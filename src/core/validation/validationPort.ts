// core/validation/validationPort.ts

import { ValidationResult } from "./validationTypes";

export interface ValidationPort {
  validate<T>(schema: unknown, data: T): Promise<ValidationResult>;
}
