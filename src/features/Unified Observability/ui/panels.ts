export function MetricsOverviewPanel({ data }: { data: any }) {
  return (
    <section>
      <h2 className="text-lg font-semibold">Metrics Overview</h2>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </section>
  );
}

export function LogsOverviewPanel({ data }: { data: any }) {
  return (
    <section>
      <h2 className="text-lg font-semibold">Logs Overview</h2>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </section>
  );
}

export function TracesOverviewPanel({ data }: { data: any }) {
  return (
    <section>
      <h2 className="text-lg font-semibold">Traces Overview</h2>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </section>
  );
}

export function IncidentSummaryPanel({ data }: { data: any }) {
  return (
    <section>
      <h2 className="text-lg font-semibold">Incidents</h2>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </section>
  );
}

export function HotspotPanel({ data }: { data: any }) {
  return (
    <section>
      <h2 className="text-lg font-semibold">Hotspots</h2>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </section>
  );
}

export function ReplaySummaryPanel({ data }: { data: any }) {
  return (
    <section>
      <h2 className="text-lg font-semibold">Replay Summary</h2>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </section>
  );
}
