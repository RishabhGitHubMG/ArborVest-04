import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface LogEntry {
  id: string;
  timestamp: Date;
  level: 'error' | 'warn' | 'info' | 'debug';
  message: string;
  context?: any;
  stackTrace?: string;
  source?: string;
  userId?: string;
  sessionId?: string;
}

@Injectable({
  providedIn: 'root',
})
export class ErrorLoggerService {
  private logs$ = new BehaviorSubject<LogEntry[]>([]);
  private errors$ = new BehaviorSubject<LogEntry[]>([]);
  private sessionId = this.generateSessionId();
  private maxLogs = 100;

  constructor() {
    this.initializeSessionTracking();
  }

  private generateSessionId(): string {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private initializeSessionTracking(): void {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('app_session_id', this.sessionId);
      window.addEventListener('unload', () => this.flush());
    }
  }

  error(
    message: string,
    context?: any,
    stackTrace?: string,
    source?: string,
  ): LogEntry {
    const entry = this.createLogEntry('error', message, context, stackTrace, source);
    this.addLog(entry);
    this.addError(entry);
    console.error(`[${entry.id}] ${message}`, context);
    return entry;
  }

  warn(message: string, context?: any, source?: string): LogEntry {
    const entry = this.createLogEntry('warn', message, context, undefined, source);
    this.addLog(entry);
    console.warn(`[${entry.id}] ${message}`, context);
    return entry;
  }

  info(message: string, context?: any, source?: string): LogEntry {
    const entry = this.createLogEntry('info', message, context, undefined, source);
    this.addLog(entry);
    console.info(`[${entry.id}] ${message}`, context);
    return entry;
  }

  debug(message: string, context?: any, source?: string): LogEntry {
    const entry = this.createLogEntry('debug', message, context, undefined, source);
    this.addLog(entry);
    console.debug(`[${entry.id}] ${message}`, context);
    return entry;
  }

  private createLogEntry(
    level: 'error' | 'warn' | 'info' | 'debug',
    message: string,
    context?: any,
    stackTrace?: string,
    source?: string,
  ): LogEntry {
    return {
      id: `log_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date(),
      level,
      message,
      context,
      stackTrace,
      source,
      sessionId: this.sessionId,
    };
  }

  private addLog(entry: LogEntry): void {
    const logs = this.logs$.value;
    const updated = [...logs, entry];
    if (updated.length > this.maxLogs) {
      updated.shift();
    }
    this.logs$.next(updated);
  }

  private addError(entry: LogEntry): void {
    const errors = this.errors$.value;
    const updated = [...errors, entry];
    if (updated.length > this.maxLogs) {
      updated.shift();
    }
    this.errors$.next(updated);
  }

  getLogs(): Observable<LogEntry[]> {
    return this.logs$.asObservable();
  }

  getErrors(): Observable<LogEntry[]> {
    return this.errors$.asObservable();
  }

  getLogsByLevel(level: string): Observable<LogEntry[]> {
    return new Observable((observer) => {
      const filtered = this.logs$.value.filter((log) => log.level === level);
      observer.next(filtered);
      observer.complete();
    });
  }

  getLogById(id: string): LogEntry | undefined {
    return this.logs$.value.find((log) => log.id === id);
  }

  clearLogs(): void {
    this.logs$.next([]);
    this.errors$.next([]);
  }

  exportLogs(): string {
    const logs = this.logs$.value;
    return JSON.stringify(logs, null, 2);
  }

  flush(): void {
    const logs = this.logs$.value;
    if (logs.length > 0) {
      try {
        const logsJson = JSON.stringify(logs);
        const blob = new Blob([logsJson], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `error-logs-${this.sessionId}.json`;
        a.click();
        URL.revokeObjectURL(url);
      } catch (error) {
        console.error('Failed to export logs', error);
      }
    }
  }

  getSessionId(): string {
    return this.sessionId;
  }
}
