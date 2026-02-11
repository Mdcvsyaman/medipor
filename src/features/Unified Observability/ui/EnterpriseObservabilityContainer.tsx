type EnterpriseObservabilityContainerProps = {
  state: any;
};

export function EnterpriseObservabilityContainer({
  state,
}: EnterpriseObservabilityContainerProps) {
  return (
    <div className="enterprise-observability-container">
      <header className="mb-4">
        <h1 className="text-xl font-semibold">Session Replay</h1>
      </header>
      <pre>{JSON.stringify(state, null, 2)}</pre>
    </div>
  );
}
