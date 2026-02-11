export interface LoggerPort {
  info(message: string, data?: unknown): void;
  error(message: string, data?: unknown): void;
}
