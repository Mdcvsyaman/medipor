// core/logger/loggerPort.ts

import { LogEntry, LogLevel } from "./loggerTypes";

export interface LoggerPort {
  log(level: LogLevel, message: string, metadata?: Record<string, unknown>): Promise<LogEntry>;
  getAll(): Promise<LogEntry[]>;
}
