export function exportNotebookAsMarkdown(notebook: {
  incidentId?: string;
  rca?: any;
  depMap?: any;
  anomalies?: any;
}) {
  const lines: string[] = [];

  lines.push(`# Incident Notebook`);
  lines.push("");
  lines.push(`Incident ID: **${notebook.incidentId ?? "N/A"}**`);
  lines.push("");

  if (notebook.rca) {
    lines.push(`## Root Cause Analysis`);
    lines.push(`Primary service: **${notebook.rca.primaryService ?? "N/A"}**`);
    lines.push(`Confidence: **${notebook.rca.confidence.toUpperCase()}**`);
    lines.push("");
    lines.push(notebook.rca.narrative);
    lines.push("");
  }

  if (notebook.depMap) {
    lines.push(`## Dependency Map`);
    lines.push(notebook.depMap.narrative);
    lines.push("");
    if (notebook.depMap.hubs?.length) {
      lines.push(`### Critical Hubs`);
      notebook.depMap.hubs.forEach((h: any) => {
        lines.push(`- ${h.service} (degree ${h.degree})`);
      });
      lines.push("");
    }
  }

  if (notebook.anomalies) {
    lines.push(`## Anomaly Patterns`);
    lines.push(notebook.anomalies.narrative);
    lines.push("");
    if (notebook.anomalies.combinedHotspots?.length) {
      lines.push(`### Hotspots`);
      notebook.anomalies.combinedHotspots.forEach((h: any) => {
        lines.push(`- ${h.service} (score ${h.score.toFixed(1)})`);
      });
      lines.push("");
    }
  }

  return lines.join("\n");
}

export function exportNotebookAsJson(notebook: any) {
  return JSON.stringify(notebook, null, 2);
}

export function triggerDownload(filename: string, content: string) {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
