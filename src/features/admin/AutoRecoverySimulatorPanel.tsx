import React, { useEffect, useMemo, useState } from "react";
import { Card } from "../../components/common/Card";
import { useUnifiedIncident } from "../../context/UnifiedIncidentContext";

export default function AutoRecoverySimulatorPanel() {
  const { incidents } = useUnifiedIncident();
  const [autoRecovering, setAutoRecovering] = useState(false);

  const affectedServices = useMemo(
    () => Array.from(new Set(incidents.map(i => i.service))),
    [incidents]
  );

  useEffect(() => {
    if (!autoRecovering) return;

    const timer = setTimeout(() => {
      setAutoRecovering(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [autoRecovering]);

  return (
    <Card className="p-6">
      <h2 className="text-xl font-bold mb-3">Auto‑Recovery Simulator</h2>

      <p className="text-xs text-slate-500 mb-4">
        Sistem arızalı servisleri otomatik olarak toparlamayı simüle eder.
      </p>

      <button
        onClick={() => setAutoRecovering(true)}
        className="px-3 py-1 rounded bg-blue-600 text-white text-xs hover:bg-blue-700"
      >
        Auto‑Recover Başlat
      </button>

      <div className="mt-4 text-xs">
        <p className="font-mono text-slate-400 mb-1">Etkilenen servisler:</p>
        {affectedServices.length === 0 && (
          <p className="text-slate-500">Şu anda arıza yok.</p>
        )}
        {affectedServices.length > 0 && (
          <ul className="list-disc ml-4">
            {affectedServices.map(svc => (
              <li key={svc}>{svc}</li>
            ))}
          </ul>
        )}
      </div>

      {autoRecovering && (
        <p className="mt-4 text-green-500 text-xs font-mono">
          Auto‑Recovery çalışıyor…
        </p>
      )}
    </Card>
  );
}
