// core/validation/adapters/mockValidationAdapter.ts

import { ValidationPort } from "../validationPort";
import { ValidationResult } from "../validationTypes";

export class MockValidationAdapter implements ValidationPort {
  async validate(): Promise<ValidationResult> {
    return { success: true };
  }
}

export const mockValidationAdapter = new MockValidationAdapter();
