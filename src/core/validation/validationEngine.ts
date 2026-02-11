// core/validation/validationEngine.ts

import { ValidationPort } from "./validationPort";
import { ValidationResult } from "./validationTypes";

export class ValidationEngine {
  private adapter: ValidationPort;

  constructor(adapter: ValidationPort) {
    this.adapter = adapter;
  }

  async validate<T>(schema: unknown, data: T): Promise<ValidationResult> {
    return this.adapter.validate(schema, data);
  }
}
