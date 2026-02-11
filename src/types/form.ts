// src/types/form.ts

export type FormFieldError = {
  field: string;
  message: string;
};

export type FormState<T> = {
  values: T;
  errors: FormFieldError[];
  isSubmitting: boolean;
  isValid: boolean;
};

export type FormSubmitResult = {
  success: boolean;
  message?: string;
};
