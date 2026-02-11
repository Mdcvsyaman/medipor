import { normalizeSmiEvent, type SmiEvent } from '../core/events/incidentCorrelationEngine'
import { useIncidentAlert } from '../context/IncidentAlertContext'

export class SMIEngine {
  private listeners: ((e: SmiEvent) => void)[] = []

  subscribe(listener: (e: SmiEvent) => void) {
    this.listeners.push(listener)
  }

  emit(event: SmiEvent) {
    for (const l of this.listeners) l(event)
  }

  processTelemetry(service: string, data: { latency: number; errors: number; cpu: number; ram: number }) {
    const now = Date.now()

    if (data.latency > 250) {
      this.emit({
        id: crypto.randomUUID(),
        svc: service,
        kind: 'latency_spike',
        severity: data.latency > 400 ? 'high' : 'medium',
        ts: now,
        meta: { latency: data.latency }
      })
    }

    if (data.errors > 0) {
      this.emit({
        id: crypto.randomUUID(),
        svc: service,
        kind: 'error_spike',
        severity: data.errors > 5 ? 'high' : 'medium',
        ts: now,
        meta: { errors: data.errors }
      })
    }

    if (data.cpu > 85) {
      this.emit({
        id: crypto.randomUUID(),
        svc: service,
        kind: 'cpu_spike',
        severity: data.cpu > 95 ? 'high' : 'medium',
        ts: now,
        meta: { cpu: data.cpu }
      })
    }

    if (data.ram > 85) {
      this.emit({
        id: crypto.randomUUID(),
        svc: service,
        kind: 'ram_spike',
        severity: data.ram > 95 ? 'high' : 'medium',
        ts: now,
        meta: { ram: data.ram }
      })
    }
  }
}

export function useSMIEngine() {
  const { pushIncident } = useIncidentAlert()
  const engine = new SMIEngine()

  engine.subscribe(e => {
    const unified = normalizeSmiEvent(e)
    pushIncident(unified)
  })

  return engine
}
