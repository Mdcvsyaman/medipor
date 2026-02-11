import React, { useState } from "react";

export type FDGNode = {
  id: string;
  label: string;
};

export type FDGLink = {
  source: string;
  target: string;
};

interface ForceDirectedGraphProps {
  nodes: FDGNode[];
  links: FDGLink[];
  highlightedNodeId?: string;
  onNodeClick?: (id: string) => void;
}

export default function ForceDirectedGraph({
  nodes,
  links,
  highlightedNodeId,
  onNodeClick,
}: ForceDirectedGraphProps) {
  const [zoom, setZoom] = useState(1);
  const [offsetX, setOffsetX] = useState(0);
  const [offsetY, setOffsetY] = useState(0);

  const width = 420;
  const height = 260;
  const radius = Math.min(width, height) / 2 - 40;

  const positionedNodes = nodes.map((node, index) => {
    const angle = (index / nodes.length) * 2 * Math.PI;
    const x = width / 2 + radius * Math.cos(angle);
    const y = height / 2 + radius * Math.sin(angle);
    return { ...node, x, y };
  });

  const nodeMap = new Map(positionedNodes.map((n) => [n.id, n]));

  const handleWheel: React.WheelEventHandler<SVGSVGElement> = (e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.1 : 0.1;
    setZoom((z) => Math.min(2.5, Math.max(0.5, z + delta)));
  };

  const handleDrag: React.MouseEventHandler<SVGSVGElement> = (e) => {
    if (e.buttons !== 1) return;
    setOffsetX((x) => x + e.movementX);
    setOffsetY((y) => y + e.movementY);
  };

  return (
    <svg
      width="100%"
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="bg-slate-950 rounded-md border border-slate-800 cursor-grab"
      onWheel={handleWheel}
      onMouseMove={handleDrag}
    >
      <g
        transform={`translate(${offsetX}, ${offsetY}) scale(${zoom})`}
        style={{ transition: "transform 0.08s linear" }}
      >
        <defs>
          <marker
            id="arrow"
            viewBox="0 0 10 10"
            refX="10"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b" />
          </marker>
        </defs>

        {links.map((link, i) => {
          const source = nodeMap.get(link.source);
          const target = nodeMap.get(link.target);
          if (!source || !target) return null;

          const isHighlighted =
            highlightedNodeId &&
            (link.source === highlightedNodeId ||
              link.target === highlightedNodeId);

          return (
            <line
              key={i}
              x1={source.x}
              y1={source.y}
              x2={target.x}
              y2={target.y}
              stroke={isHighlighted ? "#38bdf8" : "#475569"}
              strokeWidth={isHighlighted ? 2.4 : 1.4}
              markerEnd="url(#arrow)"
              opacity={0.9}
            />
          );
        })}

        {positionedNodes.map((node) => {
          const isHighlighted = node.id === highlightedNodeId;
          return (
            <g
              key={node.id}
              onClick={() => onNodeClick?.(node.id)}
              style={{ cursor: "pointer" }}
            >
              <circle
                cx={node.x}
                cy={node.y}
                r={isHighlighted ? 18 : 14}
                fill={isHighlighted ? "#0f172a" : "#020617"}
                stroke={isHighlighted ? "#38bdf8" : "#64748b"}
                strokeWidth={isHighlighted ? 3 : 1.5}
              />
              <text
                x={node.x}
                y={node.y + 4}
                textAnchor="middle"
                fontSize="10"
                fill="#e2e8f0"
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}
