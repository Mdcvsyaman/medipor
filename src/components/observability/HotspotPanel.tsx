// src/features/observability2/panels/HotspotPanel.tsx

import React from 'react';
import { HotspotPanelProps } from '../panels';

export function HotspotPanel(props: HotspotPanelProps) {
  const { panelId, state, clusters, isLoading, error, onEvent } = props;

  const handleSelect = (clusterId: string | null) => {
    onEvent({
      type: 'hotspot.cluster.select',
      payload: { clusterId },
      meta: { panelId } as any,
    });
  };

  const handleHover = (clusterId: string | null) => {
    onEvent({
      type: 'hotspot.cluster.hover',
      payload: { clusterId },
      meta: { panelId } as any,
    });
  };

  if (isLoading) {
    return <div className="p-4 text-sm text-neutral-500">Hotspot yükleniyor...</div>;
  }

  if (error) {
    return <div className="p-4 text-sm text-red-500">Hata: {error}</div>;
  }

  return (
    <div className="border rounded p-4 space-y-4">
      <h2 className="font-semibold">Hotspot Map</h2>

      <div className="space-y-2 max-h-64 overflow-auto">
        {clusters.map((cluster) => {
          const isHighlighted =
            state.correlatedClusters?.includes(cluster.id) ?? false;

          return (
            <div
              key={cluster.id}
              onClick={() => handleSelect(cluster.id)}
              onMouseEnter={() => handleHover(cluster.id)}
              onMouseLeave={() => handleHover(null)}
              className={`
                p-2 border rounded cursor-pointer
                ${isHighlighted ? 'ring-2 ring-yellow-500' : 'hover:bg-neutral-100 dark:hover:bg-neutral-800'}
              `}
            >
              <div className="text-sm font-medium">Cluster #{cluster.id}</div>
              <div className="text-xs text-neutral-500">
                Boyut: {cluster.size} • Severity: {cluster.severity}
              </div>
              <div className="text-xs text-neutral-400">
                Servisler: {cluster.services.join(', ')}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
