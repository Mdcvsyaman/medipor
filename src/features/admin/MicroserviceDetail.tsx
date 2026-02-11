import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Card } from '../../components/common'
import {
  Activity,
  Server,
  AlertTriangle,
  CheckCircle,
  RefreshCcw,
  Trash2,
  PlusCircle
} from 'lucide-react'
import { useIncidentAlert } from '../../context/IncidentAlertContext'
import { useSMIEngine } from '../../smi/SMIEngine'
import { useDRPEngine } from '../../drp/DRPEngine'

export default function MicroserviceDetail() {
  const { serviceId } = useParams()
  const { pushIncident } = useIncidentAlert()
  const smi = useSMIEngine()
  const drp = useDRPEngine()

  const [latency, setLatency] = useState<number[]>([120, 140, 160, 150, 170, 180])
  const [errors, setErrors] = useState<number[]>([1, 0, 2, 1, 0, 3])
  const [status, setStatus] = useState<'up' | 'down'>('up')
  const [logs, setLogs] = useState<string[]>([
    'Health check OK',
    'Latency stable',
    'No errors detected'
  ])
  const [loadingAction, setLoadingAction] = useState<string | null>(null)

  useEffect(() => {
    if (!serviceId) return

    async function fetchHealth() {
      try {
        const res = await fetch(`https://medipor-api.com/${serviceId}/health`)
        const data = await res.json()

        setStatus(data.status === 'up' ? 'up' : 'down')

        setLatency(prev => [...prev.slice(1), data.latency])
        setErrors(prev => [...prev.slice(1), data.errors])

        smi.processTelemetry(serviceId, {
          latency: data.latency,
          errors: data.errors,
          cpu: data.cpu ?? 0,
          ram: data.ram ?? 0
        })

        if (data.latency > 250 || data.errors > 0) {
          pushIncident({
            id: crypto.randomUUID(),
            service: serviceId,
            message: data.errors > 0 ? 'Error spike detected' : 'High latency detected',
            level: data.errors > 0 ? 'critical' : 'warning',
            time: new Date().toISOString(),
            source: 'alert'
          })
        }

        setLogs(prev => [
          `${new Date().toLocaleTimeString()} → latency ${data.latency}ms, errors ${data.errors}`,
          ...prev.slice(0, 9)
        ])
      } catch (err) {
        setStatus('down')

        pushIncident({
          id: crypto.randomUUID(),
          service: serviceId,
          message: 'Service unreachable',
          level: 'critical',
          time: new Date().toISOString(),
          source: 'alert'
        })

        setLogs(prev => [
          `${new Date().toLocaleTimeString()} → health endpoint unreachable`,
          ...prev.slice(0, 9)
        ])
      }
    }

    fetchHealth()
    const interval = setInterval(fetchHealth, 5000)
    return () => clearInterval(interval)
  }, [serviceId, smi, pushIncident])

  async function runAction(action: string) {
    if (!serviceId) return
    setLoadingAction(action)

    try {
      await fetch(`https://medipor-api.com/${serviceId}/${action}`, { method: 'POST' })

      drp.recordAction(serviceId, action as any, true)

      setLogs(prev => [
        `${new Date().toLocaleTimeString()} → ${action} executed successfully`,
        ...prev.slice(0, 9)
      ])
    } catch (err) {
      drp.recordAction(serviceId, action as any, false)

      setLogs(prev => [
        `${new Date().toLocaleTimeString()} → ${action} failed`,
        ...prev.slice(0, 9)
      ])
    }

    setLoadingAction(null)
  }

  return (
    <div className="space-y-8">

      <Card className="p-6">
        <div className="flex items-center gap-3">
          <Server className="w-6 h-6 text-primary-600" />
          <h1 className="text-2xl font-bold">Mikroservis: {serviceId}</h1>
        </div>

        <div className="mt-4">
          {status === 'up' ? (
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded text-sm inline-flex items-center gap-2">
              <CheckCircle className="w-4 h-4" /> Operational
            </span>
          ) : (
            <span className="px-3 py-1 bg-red-100 text-red-700 rounded text-sm inline-flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Degraded
            </span>
          )}
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="text-xl font-bold mb-4">Yönetim Aksiyonları</h2>

        <div className="flex flex-wrap gap-4">

          <button
            onClick={() => runAction('restart')}
            disabled={loadingAction === 'restart'}
            className="px-4 py-2 bg-primary-600 text-white rounded-lg flex items-center gap-2 disabled:opacity-50"
          >
            <RefreshCcw className="w-4 h-4" />
            Restart
          </button>

          <button
            onClick={() => runAction('flush-cache')}
            disabled={loadingAction === 'flush-cache'}
            className="px-4 py-2 bg-yellow-600 text-white rounded-lg flex items-center gap-2 disabled:opacity-50"
          >
            <Trash2 className="w-4 h-4" />
            Cache Temizle
          </button>

          <button
            onClick={() => runAction('scale-up')}
            disabled={loadingAction === 'scale-up'}
            className="px-4 py-2 bg-green-600 text-white rounded-lg flex items-center gap-2 disabled:opacity-50"
          >
            <PlusCircle className="w-4 h-4" />
            Scale Up
          </button>

        </div>
      </Card>

      <Card className="p-6">
        <h2 className="text-xl font-bold mb-4">Canlı Telemetri</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div>
            <h3 className="font-semibold mb-2 text-neutral-700 dark:text-white">Latency (ms)</h3>
            <div className="flex items-end gap-2 h-32">
              {latency.map((v, i) => (
                <div
                  key={i}
                  className="w-6 bg-primary-500/70 rounded"
                  style={{ height: `${v / 3}%` }}
                />
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-2 text-neutral-700 dark:text-white">Error Rate</h3>
            <div className="flex items-end gap-2 h-32">
              {errors.map((v, i) => (
                <div
                  key={i}
                  className={`w-6 rounded ${v > 0 ? 'bg-red-500/70' : 'bg-green-500/70'}`}
                  style={{ height: `${v * 40}%` }}
                />
              ))}
            </div>
          </div>

        </div>
      </Card>

      <Card className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <Activity className="w-6 h-6 text-primary-600" />
          <h2 className="text-xl font-bold">Health Check Logları</h2>
        </div>

        <ul className="space-y-2 text-sm text-neutral-600 dark:text-slate-300">
          {logs.map((log, i) => (
            <li key={i}>• {log}</li>
          ))}
        </ul>
      </Card>

    </div>
  )
}
