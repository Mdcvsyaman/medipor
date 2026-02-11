type EnterpriseObservabilityPanelProps = {
  mode: "metrics" | "logs" | "traces" | "alerts";
  state: any;
};

export function EnterpriseObservabilityPanel({
  mode,
  state,
}: EnterpriseObservabilityPanelProps) {
  return (
    <div className="enterprise-observability-panel">
      <header className="mb-4">
        <h1 className="text-xl font-semibold">Observability – {mode}</h1>
      </header>
      <pre>{JSON.stringify(state, null, 2)}</pre>
    </div>
  );
}
