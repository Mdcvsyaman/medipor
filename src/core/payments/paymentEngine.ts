// src/core/payments/paymentEngine.ts

import { EngineTemplate } from "../shared/engineTemplate";
import { PaymentPort } from "./paymentPort";
import { PaymentRequest, PaymentResult } from "./paymentTypes";
import { CoreError } from "../shared/coreError";

export class PaymentEngine extends EngineTemplate {
  constructor(
    private port: PaymentPort,
    telemetry,
    events
  ) {
    super(telemetry, events);
  }

  async charge(request: PaymentRequest): Promise<PaymentResult | CoreError> {
    this.log("info", "payment.charge.started", { provider: request.provider });
    this.metric("payment_charge_attempt", 1);

    const result = await this.port.charge(request);

    if ("code" in result) {
      this.log("error", "payment.charge.failed", { reason: result.code });
      return this.error("PAYMENT_FAILED", "Payment failed", { details: result });
    }

    this.event("payment.charge.success", { paymentId: result.id });
    this.log("info", "payment.charge.success", { paymentId: result.id });

    return result;
  }
}
