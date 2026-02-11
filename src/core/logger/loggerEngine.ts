// core/logger/loggerEngine.ts

import { LoggerPort } from "./loggerPort";
import { LogEntry, LogLevel } from "./loggerTypes";

export class LoggerEngine {
  private adapter: LoggerPort;

  constructor(adapter: LoggerPort) {
    this.adapter = adapter;
  }

  async debug(message: string, metadata?: Record<string, unknown>): Promise<LogEntry> {
    return this.adapter.log("debug", message, metadata);
  }

  async info(message: string, metadata?: Record<string, unknown>): Promise<LogEntry> {
    return this.adapter.log("info", message, metadata);
  }

  async warn(message: string, metadata?: Record<string, unknown>): Promise<LogEntry> {
    return this.adapter.log("warn", message, metadata);
  }

  async error(message: string, metadata?: Record<string, unknown>): Promise<LogEntry> {
    return this.adapter.log("error", message, metadata);
  }

  async getAll(): Promise<LogEntry[]> {
    return this.adapter.getAll();
  }
}
