// core/logs/logEngine.ts

import { LogEntry, LogLevel, LogSink, LogContext } from "./logTypes";

function nowIso() {
  return new Date().toISOString();
}

function randomId() {
  return `log-${Math.random().toString(36).slice(2, 10)}`;
}

export class ConsoleLogSink implements LogSink {
  write(entry: LogEntry) {
    const base = `[${entry.timestamp}] [${entry.level.toUpperCase()}] [${entry.service}]`;
    const ctx = entry.context ? ` ${JSON.stringify(entry.context)}` : "";
    // eslint-disable-next-line no-console
    console.log(`${base} ${entry.message}${ctx}`);
  }
}

export class InMemoryLogSink implements LogSink {
  private entries: LogEntry[] = [];

  write(entry: LogEntry) {
    this.entries.push(entry);
  }

  getAll() {
    return this.entries;
  }

  clear() {
    this.entries = [];
  }
}

export class LogEngine {
  private sinks: LogSink[] = [];
  private service: string;

  constructor(service: string) {
    this.service = service;
  }

  registerSink(sink: LogSink) {
    this.sinks.push(sink);
  }

  private async emit(level: LogLevel, message: string, context?: LogContext) {
    const entry: LogEntry = {
      id: randomId(),
      level,
      service: this.service,
      message,
      timestamp: nowIso(),
      context,
    };

    for (const sink of this.sinks) {
      await sink.write(entry);
    }
  }

  debug(message: string, context?: LogContext) {
    return this.emit("debug", message, context);
  }

  info(message: string, context?: LogContext) {
    return this.emit("info", message, context);
  }

  warn(message: string, context?: LogContext) {
    return this.emit("warn", message, context);
  }

  error(message: string, context?: LogContext) {
    return this.emit("error", message, context);
  }
}
