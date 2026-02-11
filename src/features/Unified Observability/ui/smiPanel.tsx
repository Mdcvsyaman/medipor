type SMIPanelProps = {
  state: {
    topology: any;
    latency: any;
    traffic: any;
    anomalies: any;
  };
};

export function SMIPanel({ state }: SMIPanelProps) {
  return (
    <div className="smi-panel space-y-4">
      <section>
        <h2 className="text-lg font-semibold">Service Topology</h2>
        {/* TopologyGraph bileşenini burada kullanabilirsiniz */}
        <pre>{JSON.stringify(state.topology, null, 2)}</pre>
      </section>

      <section>
        <h2 className="text-lg font-semibold">Latency Heatmap</h2>
        <pre>{JSON.stringify(state.latency, null, 2)}</pre>
      </section>

      <section>
        <h2 className="text-lg font-semibold">Traffic Flow</h2>
        <pre>{JSON.stringify(state.traffic, null, 2)}</pre>
      </section>

      <section>
        <h2 className="text-lg font-semibold">Anomalies</h2>
        <pre>{JSON.stringify(state.anomalies, null, 2)}</pre>
      </section>
    </div>
  );
}
