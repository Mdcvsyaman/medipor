// core/validation/adapters/zodValidationAdapter.ts

import { ValidationPort } from "../validationPort";
import { ValidationResult } from "../validationTypes";

// Not using real Zod to keep module dependency-free
export class ZodValidationAdapter implements ValidationPort {
  async validate<T>(schema: any, data: T): Promise<ValidationResult> {
    try {
      schema.parse(data);
      return { success: true };
    } catch (err: any) {
      const formatted: Record<string, string> = {};
      if (err.errors) {
        for (const e of err.errors) {
          formatted[e.path.join(".")] = e.message;
        }
      }
      return { success: false, errors: formatted };
    }
  }
}

export const zodValidationAdapter = new ZodValidationAdapter();
