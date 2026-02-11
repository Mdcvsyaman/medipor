import React, { useMemo } from "react";
import { Card } from "../../components/common";
import { useUnifiedIncident } from "../../context/UnifiedIncidentContext";

function sevWeight(sev?: string) {
  return sev === "SEV-1" ? 4 : sev === "SEV-2" ? 3 : sev === "SEV-3" ? 2 : sev === "SEV-4" ? 1 : 0;
}

function risk(score: number) {
  if (score >= 40) return "CRITICAL";
  if (score >= 20) return "HIGH";
  if (score >= 10) return "MEDIUM";
  return "LOW";
}

export default function SlaPredictorPanel() {
  const { incidents } = useUnifiedIncident();

  const { score, level, sev } = useMemo(() => {
    const sev = {
      s1: incidents.filter(i => i.severity === "SEV-1").length,
      s2: incidents.filter(i => i.severity === "SEV-2").length,
      s3: incidents.filter(i => i.severity === "SEV-3").length,
      s4: incidents.filter(i => i.severity === "SEV-4").length
    };

    const base = incidents.reduce((a, i) => a + sevWeight(i.severity), 0);
    const concurrency = Math.max(0, incidents.length - 3) * 2;
    const score = base + concurrency;

    return { score, level: risk(score), sev };
  }, [incidents]);

  return (
    <Card className="p-6">
      <h2 className="text-xl font-bold mb-3">SLA Breach Predictor</h2>

      <div className="rounded-lg border p-3 text-xs mb-3">
        <div className="flex items-center justify-between">
          <span className="font-semibold">Risk: {level}</span>
          <span className="opacity-70">Score: {score.toFixed(1)}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600 dark:text-slate-300">
        <div className="flex justify-between"><span>SEV‑1</span><span>{sev.s1}</span></div>
        <div className="flex justify-between"><span>SEV‑2</span><span>{sev.s2}</span></div>
        <div className="flex justify-between"><span>SEV‑3</span><span>{sev.s3}</span></div>
        <div className="flex justify-between"><span>SEV‑4</span><span>{sev.s4}</span></div>
      </div>
    </Card>
  );
}
