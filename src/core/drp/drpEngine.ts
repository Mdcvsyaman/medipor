// core/drp/drpEngine.ts

import { DrpPort } from "./drpPort";
import { DrpPlan, DrpPlanInput, DrpStepInput } from "./drpTypes";

export class DrpEngine {
  constructor(private port: DrpPort) {}

  listPlans(): Promise<DrpPlan[]> {
    return this.port.listPlans();
  }

  getPlan(id: string): Promise<DrpPlan | null> {
    return this.port.getPlan(id);
  }

  createPlan(input: DrpPlanInput): Promise<DrpPlan> {
    return this.port.createPlan(input);
  }

  addStep(planId: string, step: DrpStepInput) {
    return this.port.addStep(planId, step);
  }

  updateStepStatus(planId: string, stepId: string, status: string) {
    return this.port.updateStepStatus(planId, stepId, status as any);
  }

  deletePlan(id: string) {
    return this.port.deletePlan(id);
  }
}
