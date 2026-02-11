// core/drp/mockDrpAdapter.ts

import {
  DrpPlan,
  DrpPlanId,
  DrpPlanInput,
  DrpStep,
  DrpStepInput,
} from "./drpTypes";
import { DrpPort } from "./drpPort";

function now() {
  return new Date().toISOString();
}

export class MockDrpAdapter implements DrpPort {
  private plans: DrpPlan[] = [];

  constructor() {
    const seed: DrpPlan = {
      id: "plan-1",
      name: "Primary Datacenter Failure",
      description: "Failover to secondary region",
      createdAt: now(),
      updatedAt: now(),
      steps: [
        {
          id: "step-1",
          title: "Detect outage",
          status: "completed",
          order: 1,
          updatedAt: now(),
        },
        {
          id: "step-2",
          title: "Activate failover",
          status: "pending",
          order: 2,
          updatedAt: now(),
        },
      ],
    };

    this.plans.push(seed);
  }

  async listPlans(): Promise<DrpPlan[]> {
    return this.plans;
  }

  async getPlan(id: DrpPlanId): Promise<DrpPlan | null> {
    return this.plans.find((p) => p.id === id) ?? null;
  }

  async createPlan(input: DrpPlanInput): Promise<DrpPlan> {
    const plan: DrpPlan = {
      id: `plan-${this.plans.length + 1}`,
      name: input.name,
      description: input.description,
      createdAt: now(),
      updatedAt: now(),
      steps: [],
    };

    this.plans.push(plan);
    return plan;
  }

  async addStep(planId: DrpPlanId, step: DrpStepInput): Promise<DrpStep> {
    const plan = this.plans.find((p) => p.id === planId);
    if (!plan) throw new Error("Plan not found");

    const newStep: DrpStep = {
      id: `step-${plan.steps.length + 1}`,
      title: step.title,
      description: step.description,
      order: step.order,
      status: "pending",
      updatedAt: now(),
    };

    plan.steps.push(newStep);
    plan.updatedAt = now();

    return newStep;
  }

  async updateStepStatus(
    planId: DrpPlanId,
    stepId: string,
    status: DrpStep["status"]
  ): Promise<DrpStep> {
    const plan = this.plans.find((p) => p.id === planId);
    if (!plan) throw new Error("Plan not found");

    const step = plan.steps.find((s) => s.id === stepId);
    if (!step) throw new Error("Step not found");

    step.status = status;
    step.updatedAt = now();
    plan.updatedAt = now();

    return step;
  }

  async deletePlan(id: DrpPlanId): Promise<void> {
    this.plans = this.plans.filter((p) => p.id !== id);
  }
}
