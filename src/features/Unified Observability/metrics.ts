// src/pages/api/observability2/metrics.ts

import type { NextApiRequest, NextApiResponse } from 'next';
import type { PulseMetricSeries } from '@/features/observability2/types';

export default function handler(
  _req: NextApiRequest,
  res: NextApiResponse<PulseMetricSeries[]>
) {
  const data: PulseMetricSeries[] = [
    {
      id: 'cpu',
      name: 'CPU Usage',
      unit: '%',
      points: [
        { timestamp: '2025-02-07T12:59:00.000Z', value: 42 },
        { timestamp: '2025-02-07T13:00:00.000Z', value: 55 },
      ],
    },
    {
      id: 'latency',
      name: 'Latency P95',
      unit: 'ms',
      points: [
        { timestamp: '2025-02-07T12:59:00.000Z', value: 210 },
        { timestamp: '2025-02-07T13:00:00.000Z', value: 340 },
      ],
    },
  ];

  res.status(200).json(data);
}
