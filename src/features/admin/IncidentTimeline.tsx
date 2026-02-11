import { useState, useMemo } from 'react'
import { Card } from '../../components/common'
import { useIncidentAlert } from '../../context/IncidentAlertContext'
import {
  AlertTriangle,
  Clock,
  Server,
  Share2,
  Play,
  Pause,
  Square
} from 'lucide-react'
import {
  buildIncidentClusters,
  findClusterForIncident,
  type UnifiedIncident
} from '../../core/events/incidentCorrelationEngine'
import { useIncidentReplay } from '../../hooks/useIncidentReplay'
import ClusterGraphOverlay from './ClusterGraphOverlay'

export default function IncidentTimeline() {
  const { incidents } = useIncidentAlert()
  const [selected, setSelected] = useState<string | null>(null)

  const unified: UnifiedIncident[] = useMemo(
    () =>
      incidents.map(i => ({
        ...i,
        source: i.source ?? 'alert'
      })),
    [incidents]
  )

  const clusters = useMemo(() => buildIncidentClusters(unified), [unified])
  const selectedIncident = unified.find(i => i.id === selected) || null
  const selectedCluster = selectedIncident
    ? findClusterForIncident(clusters, selectedIncident.id)
    : undefined

  const replay = useIncidentReplay(unified)

  const activeReplayCluster = replay.current
    ? findClusterForIncident(clusters, replay.current.id)
    : undefined

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

      {/* Timeline + Replay */}
      <Card className="p-6 lg:col-span-2">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Incident Timeline</h2>

          <div className="flex items-center gap-2">
            <button
              onClick={replay.play}
              className="px-3 py-1 bg-primary-600 text-white rounded flex items-center gap-1"
            >
              <Play className="w-4 h-4" /> Oynat
            </button>

            <button
              onClick={replay.pause}
              className="px-3 py-1 bg-yellow-600 text-white rounded flex items-center gap-1"
            >
              <Pause className="w-4 h-4" /> Duraklat
            </button>

            <button
              onClick={replay.stop}
              className="px-3 py-1 bg-red-600 text-white rounded flex items-center gap-1"
            >
              <Square className="w-4 h-4" /> Durdur
            </button>

            <select
              onChange={e => replay.setSpeed(Number(e.target.value))}
              className="px-2 py-1 border rounded text-sm"
            >
              <option value="2000">0.5x</option>
              <option value="1000">1x</option>
              <option value="500">2x</option>
              <option value="200">5x</option>
            </select>
          </div>
        </div>

        <ul className="space-y-4">
          {unified.map(i => {
            const isReplay = replay.current?.id === i.id
            const isSelected = selected === i.id

            return (
              <li
                key={i.id}
                onClick={() => setSelected(i.id)}
                className={`
                  p-4 rounded-lg border cursor-pointer transition
                  ${isReplay ? 'bg-blue-600 text-white border-blue-700 shadow-lg shadow-blue-500/40' : ''}
                  ${!isReplay && isSelected ? 'bg-red-600 text-white border-red-700' : ''}
                  ${!isReplay && !isSelected ? 'bg-neutral-50 dark:bg-slate-800 border-neutral-200 dark:border-slate-700 hover:bg-neutral-100 dark:hover:bg-slate-700' : ''}
                `}
              >
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-5 h-5" />
                  <div>
                    <p className="font-semibold">
                      {i.service}{' '}
                      <span className="text-xs opacity-70">({i.source})</span>
                    </p>
                    <p className="text-sm opacity-80">{i.message}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-2 text-xs opacity-70">
                  <Clock className="w-4 h-4" />
                  {i.time}
                </div>
              </li>
            )
          })}
        </ul>
      </Card>

      {/* RCA + Correlation + Graph Overlay */}
      <Card className="p-6">
        <h2 className="text-xl font-bold mb-4">Root Cause & Correlation</h2>

        {!selectedIncident && !replay.current && (
          <p className="text-neutral-500 dark:text-slate-400">
            Bir incident seçin veya replay başlatın.
          </p>
        )}

        {(selectedIncident || replay.current) && (
          <div className="space-y-4">

            <IncidentHeader
              incident={replay.current || selectedIncident!}
              isReplay={!!replay.current}
            />

            <ClusterPanel
              cluster={activeReplayCluster || selectedCluster}
              isReplayActive={!!activeReplayCluster}
            />

            {(activeReplayCluster || selectedCluster) && (
              <ClusterGraphOverlay
                services={(activeReplayCluster || selectedCluster)!.services}
                activeService={replay.current?.service ?? null}
              />
            )}

            <RcaPanel />
            <ActionPanel />
          </div>
        )}
      </Card>

    </div>
  )
}

function IncidentHeader({ incident, isReplay }: { incident: UnifiedIncident; isReplay: boolean }) {
  return (
    <>
      <div className="flex items-center gap-3">
        <Server className={`w-5 h-5 ${isReplay ? 'text-blue-400' : 'text-primary-600'}`} />
        <p className="font-semibold">
          {incident.service}{' '}
          <span className="text-xs text-neutral-500 dark:text-slate-400">
            ({incident.source}) {isReplay && '• Replay'}
          </span>
        </p>
      </div>

      <p className="text-sm text-neutral-700 dark:text-slate-300">
        {incident.message}
      </p>
    </>
  )
}

function ClusterPanel({
  cluster,
  isReplayActive
}: {
  cluster: ReturnType<typeof findClusterForIncident> | undefined
  isReplayActive: boolean
}) {
  if (!cluster) return null

  return (
    <div
      className={`
        p-3 rounded border
        bg-neutral-100 dark:bg-slate-800 dark:border-slate-700
        ${isReplayActive ? 'ring-2 ring-blue-500 animate-pulse' : ''}
      `}
    >
      <div className="flex items-center gap-2 mb-2">
        <Share2 className="w-4 h-4 text-primary-600" />
        <p className="text-sm font-semibold">Korelasyon Kümesi</p>
      </div>

      <p className="text-xs text-neutral-600 dark:text-slate-400 mb-1">
        Bu incident, aynı zaman penceresinde aşağıdaki servislerle ilişkilendirildi:
      </p>

      <ul className="text-sm space-y-1">
        {cluster.services.map(s => (
          <li
            key={s}
            className={isReplayActive ? 'text-blue-500 font-medium' : ''}
          >
            • {s}
          </li>
        ))}
      </ul>

      <p className="text-xs text-neutral-500 dark:text-slate-500 mt-2">
        Zaman aralığı: {cluster.startTime} → {cluster.endTime}
      </p>
    </div>
  )
}

function RcaPanel() {
  return (
    <div className="p-3 rounded bg-neutral-100 dark:bg-slate-800 border dark:border-slate-700">
      <p className="text-sm font-semibold mb-1">Olası Nedenler:</p>
      <ul className="text-sm space-y-1">
        <li>• Yüksek latency (network congestion)</li>
        <li>• Mikroservis CPU/RAM spike</li>
        <li>• Downstream API yanıt vermiyor</li>
        <li>• Cache invalidation gecikmesi</li>
        <li>• Database lock / slow query</li>
      </ul>
    </div>
  )
}

function ActionPanel() {
  return (
    <div className="p-3 rounded bg-neutral-100 dark:bg-slate-800 border dark:border-slate-700">
      <p className="text-sm font-semibold mb-1">Önerilen Aksiyonlar:</p>
      <ul className="text-sm space-y-1">
        <li>• Mikroservisi yeniden başlat</li>
        <li>• Cache temizle</li>
        <li>• CPU/RAM kullanımını izle</li>
        <li>• DB latency grafiğini kontrol et</li>
        <li>• Downstream servis health durumunu kontrol et</li>
      </ul>
    </div>
  )
}
