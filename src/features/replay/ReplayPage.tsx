import React, { useEffect, useMemo, useState } from "react";
import { Card } from "../../components/common";
import {
  ReplayEvent,
  ReplayState,
  buildIncidentAwareReplay,
  getReplayProgress
} from "../../core/replay/replayEngine";
import { useUnifiedIncident } from "../../context/UnifiedIncidentContext";

const BASE_EVENTS: ReplayEvent[] = [
  { id: "1", timestamp: 0, type: "AUTH", payload: "Login attempt" },
  { id: "2", timestamp: 1000, type: "AUTH", payload: "MFA challenge" },
  { id: "3", timestamp: 2000, type: "API", payload: "GET /patients/123" },
  { id: "4", timestamp: 3000, type: "DB", payload: "SELECT * FROM patients WHERE id=123" },
  { id: "5", timestamp: 4000, type: "API", payload: "200 OK" }
];

export default function ReplayPage() {
  const { currentIncident } = useUnifiedIncident();

  const incidentAwareEvents = useMemo(
    () =>
      buildIncidentAwareReplay(BASE_EVENTS, currentIncident && {
        id: currentIncident.id,
        service: currentIncident.service
      }),
    [currentIncident]
  );

  const [state, setState] = useState<ReplayState>({
    events: incidentAwareEvents,
    cursor: 0,
    playing: false,
    speed: 1
  });

  const [log, setLog] = useState<string[]>([]);

  // incident değişince replay setini güncelle
  useEffect(() => {
    setState(prev => ({
      ...prev,
      events: incidentAwareEvents,
      cursor: 0,
      playing: false
    }));
    setLog([]);
  }, [incidentAwareEvents]);

  useEffect(() => {
    if (!state.playing) return;
    if (state.cursor >= state.events.length) return;

    const timeout = setTimeout(() => {
      const event = state.events[state.cursor];
      const prefix = event.incidentId
        ? `[${event.incidentId} | ${event.service}] `
        : "";
      setLog(prev => [...prev, `${prefix}${event.type}: ${event.payload}`]);
      setState(prev => ({ ...prev, cursor: prev.cursor + 1 }));
    }, 500 / state.speed);

    return () => clearTimeout(timeout);
  }, [state.playing, state.cursor, state.events, state.speed]);

  const progress = useMemo(() => getReplayProgress(state), [state]);

  const togglePlay = () => {
    setState(prev => ({
      ...prev,
      playing: !prev.playing && prev.cursor >= prev.events.length ? false : !prev.playing,
      cursor: !prev.playing && prev.cursor >= prev.events.length ? 0 : prev.cursor
    }));
    if (!state.playing && state.cursor >= state.events.length) {
      setLog([]);
    }
  };

  const scrub = (value: number) => {
    const cursor = Math.round(value * state.events.length);
    setState(prev => ({ ...prev, cursor, playing: false }));
    setLog(
      state.events.slice(0, cursor).map(e => {
        const prefix = e.incidentId ? `[${e.incidentId} | ${e.service}] ` : "";
        return `${prefix}${e.type}: ${e.payload}`;
      })
    );
  };

  const changeSpeed = (speed: number) => {
    setState(prev => ({ ...prev, speed }));
  };

  return (
    <Card className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Replay Engine (Incident‑aware)</h2>
        {currentIncident && (
          <span className="text-xs text-slate-500">
            Incident: {currentIncident.id} — {currentIncident.service}
          </span>
        )}
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={togglePlay}
          className="px-4 py-2 bg-primary-600 text-white rounded hover:bg-primary-700 text-sm"
        >
          {state.playing ? "Pause" : state.cursor >= state.events.length ? "Replay" : "Play"}
        </button>

        <div className="flex items-center gap-2 text-xs">
          <span>Speed:</span>
          {[0.5, 1, 2].map(s => (
            <button
              key={s}
              onClick={() => changeSpeed(s)}
              className={`px-2 py-1 rounded border text-xs ${
                state.speed === s
                  ? "bg-primary-600 text-white border-primary-600"
                  : "border-slate-400 text-slate-600"
              }`}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(progress * 100)}
          onChange={e => scrub(Number(e.target.value) / 100)}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-slate-500">
          <span>0</span>
          <span>{state.events.length}</span>
        </div>
      </div>

      <div className="bg-slate-900 text-slate-200 p-4 rounded h-48 overflow-auto text-sm">
        {log.map((l, i) => (
          <div key={i}>{l}</div>
        ))}
      </div>
    </Card>
  );
}
