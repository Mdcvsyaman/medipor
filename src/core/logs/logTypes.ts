// core/logs/logTypes.ts

export type LogLevel = "debug" | "info" | "warn" | "error";

export type LogContext = {
  correlationId?: string;
  requestId?: string;
  sessionId?: string;
  userId?: string;
  metadata?: Record<string, unknown>;
};

export type LogEntry = {
  id: string;
  level: LogLevel;
  service: string;
  message: string;
  timestamp: string;
  context?: LogContext;
};

export interface LogSink {
  write(entry: LogEntry): void | Promise<void>;
}
