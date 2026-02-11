// src/core/payments/paymentTypes.ts

export type PaymentRequest = {
  amount: number;
  currency: string;
  provider: "stripe" | "iyzico";
  metadata?: Record<string, unknown>;
};

export type PaymentResult = {
  id: string;
  status: "success" | "failed";
  provider: string;
  raw: unknown;
};
