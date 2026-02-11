// src/core/payments/adapters/stripeAdapter.ts

import { PaymentPort } from "../paymentPort";
import { PaymentRequest, PaymentResult } from "../paymentTypes";
import { createCoreError } from "../../shared/coreError";

export class StripeAdapter implements PaymentPort {
  async charge(request: PaymentRequest): Promise<PaymentResult | ReturnType<typeof createCoreError>> {
    try {
      return {
        id: "stripe-" + crypto.randomUUID(),
        status: "success",
        provider: "stripe",
        raw: { request },
      };
    } catch (err) {
      return createCoreError("PAYMENT_FAILED", "Stripe payment failed", { err });
    }
  }
}
