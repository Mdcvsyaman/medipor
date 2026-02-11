export type CoreError = {
  code: string;
  message: string;
  details?: unknown;
};

export function createCoreError(
  code: string,
  message: string,
  details?: unknown
): CoreError {
  return { code, message, details };
}
