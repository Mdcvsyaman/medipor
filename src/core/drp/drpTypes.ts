// core/drp/drpTypes.ts

export type DrpPlanId = string;

export type DrpStepStatus = "pending" | "in_progress" | "completed" | "failed";

export type DrpStep = {
  id: string;
  title: string;
  description?: string;
  status: DrpStepStatus;
  order: number;
  updatedAt: string;
};

export type DrpPlan = {
  id: DrpPlanId;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
  steps: DrpStep[];
};

export type DrpPlanInput = {
  name: string;
  description?: string;
};

export type DrpStepInput = {
  title: string;
  description?: string;
  order: number;
};
