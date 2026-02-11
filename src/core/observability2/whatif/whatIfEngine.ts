// core/observability2/whatif/whatIfEngine.ts

import { UnifiedEvent, MetricPoint, ServiceEdge } from "../types";

export type WhatIfScenario = {
  id: string;
  title: string;
  description?: string;
  simulate: (ctx: WhatIfContext) => Promise<WhatIfResult>;
};

export type WhatIfContext = {
  events: UnifiedEvent[];
  metrics: MetricPoint[];
  dependencies: ServiceEdge[];
  metadata?: Record<string, unknown>;
};

export type WhatIfResult = {
  scenarioId: string;
  timestamp: string;
  impact: {
    affectedServices: string[];
    estimatedLatencyIncrease?: number;
    estimatedErrorRateIncrease?: number;
  };
  details?: string;
};

export class WhatIfEngine {
  private scenarios: WhatIfScenario[] = [];

  register(scenario: WhatIfScenario) {
    if (this.scenarios.find((s) => s.id === scenario.id)) {
      throw new Error(`What-if scenario already registered: ${scenario.id}`);
    }
    this.scenarios.push(scenario);
  }

  list() {
    return this.scenarios;
  }

  async run(
    scenarioId: string,
    events: UnifiedEvent[],
    metrics: MetricPoint[],
    dependencies: ServiceEdge[]
  ): Promise<WhatIfResult> {
    const scenario = this.scenarios.find((s) => s.id === scenarioId);
    if (!scenario) throw new Error(`Scenario not found: ${scenarioId}`);

    const ctx: WhatIfContext = {
      events,
      metrics,
      dependencies,
      metadata: {},
    };

    const result = await scenario.simulate(ctx);

    return {
      ...result,
      timestamp: new Date().toISOString(),
    };
  }
}

export const whatIfEngine = new WhatIfEngine();
