import React, { useEffect, useRef, useState } from "react";
import * as d3 from "d3";
import { Card } from "../../components/common";
import { useUnifiedIncident } from "../../context/UnifiedIncidentContext";
import { buildIncidentClusters } from "../../core/events/incidentCorrelationEngine";

export default function ClusterGraph() {
  const { incidents } = useUnifiedIncident();
  const ref = useRef<SVGSVGElement | null>(null);
  const [selectedService, setSelectedService] = useState<string | null>(null);

  useEffect(() => {
    if (!ref.current) return;

    const clusters = buildIncidentClusters(incidents);

    const weightMap: Record<string, number> = {};
    clusters.forEach(c => {
      const services = Array.from(new Set(c.services));
      for (let i = 0; i < services.length; i++) {
        for (let j = i + 1; j < services.length; j++) {
          const key = [services[i], services[j]].sort().join("::");
          weightMap[key] = (weightMap[key] || 0) + 1;
        }
      }
    });

    const services = Array.from(
      new Set(Object.keys(weightMap).flatMap(k => k.split("::")))
    );

    const nodes = services.map(s => ({
      id: s,
      severity: maxSeverityForService(s, incidents)
    }));

    const links = Object.entries(weightMap).map(([key, w]) => {
      const [a, b] = key.split("::");
      return { source: a, target: b, weight: w };
    });

    const svg = d3.select(ref.current);
    svg.selectAll("*").remove();

    const width = 360;
    const height = 360;

    const g = svg
      .attr("viewBox", `0 0 ${width} ${height}`)
      .append("g");

    const simulation = d3
      .forceSimulation(nodes as any)
      .force(
        "link",
        d3
          .forceLink(links as any)
          .id((d: any) => d.id)
          .distance(d => 40 + (80 / (d as any).weight))
      )
      .force("charge", d3.forceManyBody().strength(-180))
      .force("center", d3.forceCenter(width / 2, height / 2));

    const link = g
      .selectAll("line")
      .data(links)
      .enter()
      .append("line")
      .attr("stroke", d => `rgba(96,165,250,${Math.min(0.2 + d.weight * 0.15, 0.9)})`)
      .attr("stroke-width", d => Math.min(1 + d.weight * 0.5, 4));

    const node = g
      .selectAll("circle")
      .data(nodes)
      .enter()
      .append("circle")
      .attr("r", 10)
      .attr("fill", d => severityColor(d.severity))
      .attr("stroke", d => (d.id === selectedService ? "#f97316" : "transparent"))
      .attr("stroke-width", d => (d.id === selectedService ? 3 : 0))
      .call(
        d3
          .drag<any, any>()
          .on("start", dragStart(simulation))
          .on("drag", dragged)
          .on("end", dragEnd(simulation))
      )
      .on("click", (_event: any, d: any) => {
        const svc = d.id as string;
        setSelectedService(prev => (prev === svc ? null : svc));

        if (typeof window !== "undefined") {
          const ev = new CustomEvent("cluster-node-selected", {
            detail: { service: svc }
          });
          window.dispatchEvent(ev);
        }
      });

    const label = g
      .selectAll("text")
      .data(nodes)
      .enter()
      .append("text")
      .text(d => d.id)
      .attr("font-size", "9px")
      .attr("fill", "#ccc");

    simulation.on("tick", () => {
      link
        .attr("x1", (d: any) => d.source.x)
        .attr("y1", (d: any) => d.source.y)
        .attr("x2", (d: any) => d.target.x)
        .attr("y2", (d: any) => d.target.y);

      node
        .attr("cx", (d: any) => d.x)
        .attr("cy", (d: any) => d.y)
        .attr("stroke", (d: any) =>
          d.id === selectedService ? "#f97316" : "transparent"
        )
        .attr("stroke-width", (d: any) => (d.id === selectedService ? 3 : 0));

      label
        .attr("x", (d: any) => d.x + 12)
        .attr("y", (d: any) => d.y + 4);
    });
  }, [incidents, selectedService]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const handler = (e: any) => {
      const svc = e.detail?.service || null;
      setSelectedService(svc);
    };
    window.addEventListener("cluster-node-selected", handler);
    return () => window.removeEventListener("cluster-node-selected", handler);
  }, []);

  return (
    <Card className="p-6">
      <h2 className="text-xl font-bold mb-4">Cluster Graph (Force‑Directed)</h2>
      <svg ref={ref} className="w-full h-80" />
    </Card>
  );
}

function maxSeverityForService(service: string, incidents: any[]) {
  const sevRank = (sev: string) =>
    sev === "SEV-1" ? 4 : sev === "SEV-2" ? 3 : sev === "SEV-3" ? 2 : sev === "SEV-4" ? 1 : 0;

  return Math.max(
    ...incidents.filter(i => i.service === service).map(i => sevRank(i.severity)),
    0
  );
}

function severityColor(rank: number) {
  if (rank === 4) return "#dc2626";
  if (rank === 3) return "#ea580c";
  if (rank === 2) return "#facc15";
  if (rank === 1) return "#3b82f6";
  return "#6b7280";
}

function dragStart(sim: any) {
  return (event: any) => {
    if (!event.active) sim.alphaTarget(0.3).restart();
    event.subject.fx = event.subject.x;
    event.subject.fy = event.subject.y;
  };
}

function dragged(event: any) {
  event.subject.fx = event.x;
  event.subject.fy = event.y;
}

function dragEnd(sim: any) {
  return (event: any) => {
    if (!event.active) sim.alphaTarget(0);
    event.subject.fx = null;
    event.subject.fy = null;
  };
}
