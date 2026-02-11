import { Card } from '../../../components/common'
import { useIncidentAlert } from '../../../context/IncidentAlertContext'
import { useIncidentReplay } from '../../../hooks/useIncidentReplay'
import { buildIncidentClusters, findClusterForIncident } from '../../../core/events/incidentCorrelationEngine'
import ClusterGraphOverlay from '../../admin/ClusterGraphOverlay'
import { useFeatureFlag } from '../../../hooks/useFeatureFlag'

export default function ClusterIntelligence() {
  const { incidents } = useIncidentAlert()
  const replayEnabled = useFeatureFlag('replay')
  const graphEnabled = useFeatureFlag('graph')

  const replay = useIncidentReplay(incidents)
  const clusters = buildIncidentClusters(incidents)
  const activeCluster =
    replayEnabled && replay.current
      ? findClusterForIncident(clusters, replay.current.id)
      : null

  if (!graphEnabled) {
    return (
      <Card className="p-4 h-full">
        <h2 className="text-lg font-bold mb-3">Cluster Intelligence</h2>
        <p className="text-sm text-neutral-500 dark:text-slate-400">
          Bu tenant için Graph özelliği aktif değil.
        </p>
      </Card>
    )
  }

  return (
    <Card className="p-4 h-full">
      <h2 className="text-lg font-bold mb-3">Cluster Intelligence</h2>

      {!activeCluster && (
        <p className="text-neutral-500 dark:text-slate-400">
          Replay başlatıldığında cluster grafiği burada görünür.
        </p>
      )}

      {activeCluster && (
        <>
          <div className="p-3 rounded border bg-neutral-100 dark:bg-slate-800 animate-pulse ring-2 ring-blue-500">
            <p className="text-sm font-semibold mb-1">Aktif Cluster</p>
            <ul className="text-sm space-y-1">
              {activeCluster.services.map(s => (
                <li key={s}>• {s}</li>
              ))}
            </ul>
          </div>

          <ClusterGraphOverlay
            services={activeCluster.services}
            activeService={replayEnabled ? replay.current?.service ?? null : null}
          />
        </>
      )}
    </Card>
  )
}
