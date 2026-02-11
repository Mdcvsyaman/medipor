// src/core/payments/paymentPort.ts

import { PaymentRequest, PaymentResult } from "./paymentTypes";
import { CoreError } from "../shared/coreError";

export interface PaymentPort {
  charge(request: PaymentRequest): Promise<PaymentResult | CoreError>;
}
