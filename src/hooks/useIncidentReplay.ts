import { useEffect, useRef, useState } from 'react'
import { IncidentReplayEngine } from '../core/events/incidentReplayEngine'
import type { Incident } from '../context/IncidentAlertContext'

export function useIncidentReplay(incidents: Incident[]) {
  const engineRef = useRef(new IncidentReplayEngine())
  const [current, setCurrent] = useState<Incident | null>(null)
  const [status, setStatus] = useState<'idle' | 'playing' | 'paused' | 'finished'>('idle')

  useEffect(() => {
    const engine = engineRef.current
    engine.load(incidents)
    engine.onUpdate((incident, s) => {
      setCurrent(incident)
      setStatus(s)
    })
  }, [incidents])

  return {
    current,
    status,
    play: () => engineRef.current.play(),
    pause: () => engineRef.current.pause(),
    stop: () => engineRef.current.stop(),
    setSpeed: (ms: number) => engineRef.current.setSpeed(ms)
  }
}
