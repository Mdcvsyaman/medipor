// src/core/payments/adapters/iyzicoAdapter.ts

import { PaymentPort } from "../paymentPort";
import { PaymentRequest, PaymentResult } from "../paymentTypes";
import { createCoreError } from "../../shared/coreError";

export class IyzicoAdapter implements PaymentPort {
  async charge(request: PaymentRequest): Promise<PaymentResult | ReturnType<typeof createCoreError>> {
    try {
      return {
        id: "iyzico-" + crypto.randomUUID(),
        status: "success",
        provider: "iyzico",
        raw: { request },
      };
    } catch (err) {
      return createCoreError("PAYMENT_FAILED", "Iyzico payment failed", { err });
    }
  }
}
