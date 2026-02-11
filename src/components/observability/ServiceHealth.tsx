import { Card } from '../../../components/common'
import { useIncidentAlert } from '../../../context/IncidentAlertContext'
import { useIncidentReplay } from '../../../hooks/useIncidentReplay'
import { Flame } from 'lucide-react'
import { useFeatureFlag } from '../../../hooks/useFeatureFlag'

export default function ServiceHealth() {
  const { incidents } = useIncidentAlert()
  const replay = useIncidentReplay(incidents)
  const hotspotsEnabled = useFeatureFlag('hotspots')

  if (!hotspotsEnabled) {
    return (
      <Card className="p-4 h-full">
        <h2 className="text-lg font-bold mb-3">Service Health & Hotspots</h2>
        <p className="text-sm text-neutral-500 dark:text-slate-400">
          Bu tenant için Hotspots özelliği aktif değil.
        </p>
      </Card>
    )
  }

  const counts = incidents.reduce((acc, i) => {
    acc[i.service] = (acc[i.service] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1])

  return (
    <Card className="p-4 h-full">
      <h2 className="text-lg font-bold mb-3">Service Health & Hotspots</h2>

      <ul className="space-y-2">
        {sorted.map(([service, count]) => {
          const active = replay.current?.service === service
          return (
            <li
              key={service}
              className={`
                p-3 rounded border flex justify-between items-center
                ${active ? 'ring-2 ring-blue-500 animate-pulse bg-blue-50 dark:bg-blue-900/30' : 'bg-neutral-50 dark:bg-slate-800'}
              `}
            >
              <div className="flex items-center gap-2">
                <Flame className={active ? 'text-blue-500' : 'text-red-500'} />
                <span className="font-medium">{service}</span>
              </div>
              <span className="text-sm font-semibold">{count} incident</span>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}
