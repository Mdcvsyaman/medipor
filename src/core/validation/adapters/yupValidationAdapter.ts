// core/validation/adapters/yupValidationAdapter.ts

import { ValidationPort } from "../validationPort";
import { ValidationResult } from "../validationTypes";

export class YupValidationAdapter implements ValidationPort {
  async validate<T>(schema: any, data: T): Promise<ValidationResult> {
    try {
      await schema.validate(data, { abortEarly: false });
      return { success: true };
    } catch (err: any) {
      const formatted: Record<string, string> = {};
      if (err.inner) {
        for (const e of err.inner) {
          formatted[e.path] = e.message;
        }
      }
      return { success: false, errors: formatted };
    }
  }
}

export const yupValidationAdapter = new YupValidationAdapter();
