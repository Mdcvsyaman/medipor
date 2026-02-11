import { Card } from '../../components/common'
import { useIncidentAlert } from '../../context/IncidentAlertContext'
import { useIncidentReplay } from '../../hooks/useIncidentReplay'
import { Flame } from 'lucide-react'
import { useMemo } from 'react'

export default function Hotspots() {
  const { incidents } = useIncidentAlert()

  const replay = useIncidentReplay(incidents)

  const counts = useMemo(() => {
    const map: Record<string, number> = {}
    for (const i of incidents) {
      map[i.service] = (map[i.service] || 0) + 1
    }
    return Object.entries(map)
      .map(([service, count]) => ({ service, count }))
      .sort((a, b) => b.count - a.count)
  }, [incidents])

  return (
    <Card className="p-6">
      <h2 className="text-xl font-bold mb-4">Hotspots</h2>

      {counts.length === 0 && (
        <p className="text-neutral-500 dark:text-slate-400">
          Henüz incident yok.
        </p>
      )}

      <ul className="space-y-3">
        {counts.map(({ service, count }) => {
          const isReplayActive = replay.current?.service === service

          return (
            <li
              key={service}
              className={`
                p-3 rounded-lg border flex items-center justify-between transition
                bg-neutral-50 dark:bg-slate-800 border-neutral-200 dark:border-slate-700
                ${isReplayActive ? 'ring-2 ring-blue-500 shadow-blue-500/40 animate-pulse' : ''}
              `}
            >
              <div className="flex items-center gap-3">
                <Flame
                  className={`
                    w-5 h-5
                    ${isReplayActive ? 'text-blue-500' : 'text-red-500'}
                  `}
                />
                <span className="font-medium">{service}</span>
              </div>

              <span
                className={`
                  text-sm font-semibold
                  ${isReplayActive ? 'text-blue-600' : 'text-neutral-700 dark:text-slate-300'}
                `}
              >
                {count} incident
              </span>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}
