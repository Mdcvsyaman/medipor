// src/pages/api/observability2/incidents.ts

import type { NextApiRequest, NextApiResponse } from 'next';
import type { IncidentEvent } from '@/features/observability2/types';

export default function handler(
  _req: NextApiRequest,
  res: NextApiResponse<IncidentEvent[]>
) {
  const data: IncidentEvent[] = [
    {
      id: 'evt1',
      incidentId: 'inc-001',
      timestamp: '2025-02-07T13:00:00.000Z',
      service: 'auth-service',
      source: 'gateway',
      env: 'prod',
      tenantId: 'demo-tenant',
      severity: 'warning',
      message: 'Login latency increased',
    },
    {
      id: 'evt2',
      incidentId: 'inc-002',
      timestamp: '2025-02-07T12:59:40.000Z',
      service: 'billing-service',
      source: 'worker',
      env: 'prod',
      tenantId: 'demo-tenant',
      severity: 'error',
      message: 'Payment processor timeout',
    },
  ];

  res.status(200).json(data);
}
