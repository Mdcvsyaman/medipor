import React, { useEffect, useMemo, useState } from "react";
import { Card } from "../../components/common";
import { useUnifiedIncident } from "../../context/UnifiedIncidentContext";
import { connectUnifiedWebSocket, UnifiedMessage, TelemetryMessage } from "./stream";

const MODES = [
  "normal",
  "latency-storm",
  "db-meltdown",
  "dependency-cascade",
  "chaos"
];

type MetricPoint = {
  t: number;
  cpu: number;
  memory: number;
  latency: number;
};

export default function Observability2() {
  const { currentIncident } = useUnifiedIncident();
  const [stream, setStream] = useState<MetricPoint[]>([]);
  const [mode, setMode] = useState("normal");

  useEffect(() => {
    const start = Date.now();

    const disconnect = connectUnifiedWebSocket(mode, (msg: UnifiedMessage) => {
      if (msg.type === "telemetry") {
        const m = msg as TelemetryMessage;
        const t = (Date.now() - start) / 1000;

        setStream(prev => {
          const next: MetricPoint = {
            t,
            cpu: m.cpu,
            memory: m.memory,
            latency: m.latency
          };
          return [...prev.slice(-59), next];
        });
      }
    });

    return () => disconnect();
  }, [mode]);

  const latest = stream[stream.length - 1];
  const cpuSeries = useMemo(() => stream.map(p => p.cpu), [stream]);
  const memSeries = useMemo(() => stream.map(p => p.memory), [stream]);
  const latSeries = useMemo(() => stream.map(p => p.latency), [stream]);

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Observability 2 — Unified Stream</h2>

          <select
            value={mode}
            onChange={e => setMode(e.target.value)}
            className="text-xs border rounded px-2 py-1"
          >
            {MODES.map(m => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <MetricSparkline label="CPU" unit="%" color="bg-teal-500" series={cpuSeries} />
          <MetricSparkline label="Memory" unit="%" color="bg-blue-500" series={memSeries} />
          <MetricSparkline label="Latency" unit="ms" color="bg-purple-500" series={latSeries} />
        </div>
      </Card>

      {currentIncident && (
        <Card className="p-6 border-red-500/40 bg-red-50 dark:bg-red-900/20">
          <h3 className="font-semibold text-red-600 dark:text-red-300 mb-2">
            Active Incident Impact
          </h3>
          <p className="text-sm opacity-80 mb-1">
            {currentIncident.title} ({currentIncident.severity}) — {currentIncident.service}
          </p>
          <p className="text-xs text-slate-500">
            Started at {currentIncident.startedAt}, last update {currentIncident.updatedAt}
          </p>
        </Card>
      )}
    </div>
  );
}

function MetricSparkline({ label, unit, color, series }) {
  const max = Math.max(100, ...series, 1);

  return (
    <div className="p-4 rounded-lg border dark:border-slate-700 bg-white dark:bg-slate-800">
      <p className="text-sm text-slate-500">{label}</p>
      {series.length > 0 && (
        <p className="text-2xl font-bold mt-1">
          {Math.round(series[series.length - 1])}
          <span className="text-sm opacity-60">{unit}</span>
        </p>
      )}
      <div className="mt-3 h-20 flex items-end gap-1">
        {series.map((v, i) => (
          <div
            key={i}
            className={`${color} rounded-sm`}
            style={{ height: `${(v / max) * 100}%`, width: "4px" }}
          />
        ))}
      </div>
    </div>
  );
}
