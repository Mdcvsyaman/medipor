// core/drp/drpPort.ts

import {
  DrpPlan,
  DrpPlanId,
  DrpPlanInput,
  DrpStep,
  DrpStepInput,
} from "./drpTypes";

export interface DrpPort {
  listPlans(): Promise<DrpPlan[]>;

  getPlan(id: DrpPlanId): Promise<DrpPlan | null>;

  createPlan(input: DrpPlanInput): Promise<DrpPlan>;

  addStep(planId: DrpPlanId, step: DrpStepInput): Promise<DrpStep>;

  updateStepStatus(
    planId: DrpPlanId,
    stepId: string,
    status: DrpStep["status"]
  ): Promise<DrpStep>;

  deletePlan(id: DrpPlanId): Promise<void>;
}
