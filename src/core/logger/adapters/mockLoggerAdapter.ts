// core/logger/adapters/mockLoggerAdapter.ts

import { LoggerPort } from "../loggerPort";
import { LogEntry, LogLevel } from "../loggerTypes";

export class MockLoggerAdapter implements LoggerPort {
  private logs: LogEntry[] = [];

  async log(level: LogLevel, message: string, metadata?: Record<string, unknown>): Promise<LogEntry> {
    const entry: LogEntry = {
      id: `mock-${Math.random().toString(36).slice(2, 10)}`,
      level,
      message,
      timestamp: new Date().toISOString(),
      metadata,
    };

    this.logs.push(entry);
    return entry;
  }

  async getAll(): Promise<LogEntry[]> {
    return this.logs;
  }
}

export const mockLoggerAdapter = new MockLoggerAdapter();
