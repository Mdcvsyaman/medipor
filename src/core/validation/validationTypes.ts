// core/validation/validationTypes.ts

export type ValidationResult = {
  success: boolean;
  errors?: Record<string, string>;
};
