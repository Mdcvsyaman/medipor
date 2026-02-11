import React, { useEffect, useMemo, useRef, useState } from "react";
import { Card } from "../../components/common";
import { ReplayEngine, ReplayEvent } from "../../core/replay/replayEngine";
import { useUnifiedIncident } from "../../context/UnifiedIncidentContext";
import { connectUnifiedWebSocket, UnifiedMessage } from "../observability2/stream";

export default function ReplayPage() {
  const { currentIncident } = useUnifiedIncident();

  const engineRef = useRef(new ReplayEngine());
  const [log, setLog] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "playing" | "paused" | "finished">("idle");
  const [events, setEvents] = useState<ReplayEvent[]>([]);

  useEffect(() => {
    const engine = engineRef.current;

    engine.onEvent((e) => {
      const prefix = e.incidentId ? `[${e.incidentId} | ${e.service}] ` : "";
      setLog((prev) => [...prev, `${prefix}${e.type}: ${JSON.stringify(e.payload)}`]);
    });

    engine.onStatus((s) => {
      setStatus(s);
    });
  }, []);

  useEffect(() => {
    const disconnect = connectUnifiedWebSocket((msg: UnifiedMessage) => {
      if (msg.type === "replay") {
        const e: ReplayEvent = {
          id: String(msg.timestamp),
          timestamp: msg.timestamp,
          type: msg.type,
          payload: msg.payload,
          service: currentIncident?.service,
          incidentId: currentIncident?.id
        };

        setEvents((prev) => [...prev, e]);
      }
    });

    return () => disconnect();
  }, [currentIncident]);

  const progress = useMemo(() => {
    if (events.length === 0) return 0;
    const engine = engineRef.current;
    return engine["cursor"] / events.length;
  }, [events, status]);

  const togglePlay = () => {
    const engine = engineRef.current;

    if (status === "playing") {
      engine.pause();
    } else {
      engine.load(events);
      engine.play();
    }
  };

  return (
    <Card className="p-6 space-y-4">
      <h2 className="text-xl font-bold">Replay Engine — Unified Stream</h2>

      <button
        onClick={togglePlay}
        className="px-4 py-2 bg-primary-600 text-white rounded text-sm"
      >
        {status === "playing" ? "Pause" : "Play"}
      </button>

      <div className="text-xs text-slate-400">
        Progress: {(progress * 100).toFixed(1)}%
      </div>

      <div className="bg-slate-900 text-slate-200 p-4 rounded h-48 overflow-auto text-sm">
        {log.map((l, i) => (
          <div key={i}>{l}</div>
        ))}
      </div>
    </Card>
  );
}
