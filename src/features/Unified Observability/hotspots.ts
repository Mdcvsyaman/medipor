// src/pages/api/observability2/hotspots.ts

import type { NextApiRequest, NextApiResponse } from 'next';
import type { HotspotCluster } from '@/features/observability2/types';

export default function handler(
  _req: NextApiRequest,
  res: NextApiResponse<HotspotCluster[]>
) {
  const data: HotspotCluster[] = [
    {
      id: 'cluster-1',
      centroid: { x: 120, y: 80 },
      size: 12,
      severity: 'critical',
      services: ['billing-service', 'payment-gateway'],
      incidentIds: ['inc-002'],
    },
    {
      id: 'cluster-2',
      centroid: { x: 300, y: 200 },
      size: 5,
      severity: 'warning',
      services: ['auth-service'],
      incidentIds: ['inc-001'],
    },
  ];

  res.status(200).json(data);
}
