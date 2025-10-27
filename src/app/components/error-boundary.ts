import { Component, Input, Output, EventEmitter, OnInit, inject, ErrorHandler } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ErrorLoggerService } from '../services/error-logger.service';

@Component({
  selector: 'app-error-boundary',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="!hasError" class="error-boundary-content">
      <ng-content></ng-content>
    </div>
    <div *ngIf="hasError" class="error-boundary-error-state">
      <div class="bg-danger/10 border border-danger rounded-lg p-6">
        <div class="flex items-start gap-4">
          <div class="flex-shrink-0">
            <svg class="w-6 h-6 text-danger" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                clip-rule="evenodd"></path>
            </svg>
          </div>
          <div class="flex-1">
            <h3 class="text-lg font-semibold text-danger">{{ title }}</h3>
            <p class="text-sm text-ink mt-2">{{ message }}</p>
            <details class="mt-4" *ngIf="showDetails">
              <summary class="cursor-pointer text-xs text-muted hover:text-ink">Details</summary>
              <pre class="mt-2 p-3 bg-surface rounded text-xs overflow-auto max-h-48 text-muted">{{ errorDetails }}</pre>
            </details>
            <p class="text-xs text-muted mt-4">Error ID: {{ errorId }}</p>
          </div>
        </div>
        <div class="flex gap-2 mt-6" *ngIf="showActions">
          <button (click)="retry()" class="px-4 py-2 bg-primary text-white rounded hover:bg-primary-dark transition text-sm font-medium"
            aria-label="Retry">
            Retry
          </button>
          <button (click)="goHome()" class="px-4 py-2 border border-ink/20 text-ink rounded hover:bg-surface-secondary transition text-sm font-medium"
            aria-label="Go to home page">
            Go Home
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .error-boundary-content {
      width: 100%;
    }
    .error-boundary-error-state {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 400px;
      padding: 1rem;
    }
  `],
})
export class ErrorBoundaryComponent implements OnInit {
  @Input() title = 'Something went wrong';
  @Input() message = 'We encountered an unexpected error. Please try again or contact support.';
  @Input() showDetails = true;
  @Input() showActions = true;
  @Output() retry = new EventEmitter<void>();
  @Output() errorOccurred = new EventEmitter<{ error: Error; errorId: string }>();

  hasError = false;
  errorDetails = '';
  errorId = '';

  private errorLogger = inject(ErrorLoggerService);

  ngOnInit(): void {
    // Setup global error handler
    if (typeof window !== 'undefined') {
      window.addEventListener('error', (event) => {
        this.handleError(event.error);
      });

      window.addEventListener('unhandledrejection', (event) => {
        this.handleError(new Error(event.reason));
      });
    }
  }

  handleError(error: Error | unknown): void {
    const errorMessage = error instanceof Error ? error.message : String(error);
    const stackTrace = error instanceof Error ? error.stack : '';

    const logEntry = this.errorLogger.error(
      errorMessage,
      { originalError: error },
      stackTrace,
      'ErrorBoundaryComponent',
    );

    this.hasError = true;
    this.errorId = logEntry.id;
    this.errorDetails = stackTrace || errorMessage;

    this.errorOccurred.emit({
      error: error instanceof Error ? error : new Error(errorMessage),
      errorId: logEntry.id,
    });
  }

  onRetry(): void {
    this.hasError = false;
    this.errorDetails = '';
    this.errorId = '';
    this.retry.emit();
  }

  goHome(): void {
    if (typeof window !== 'undefined') {
      window.location.href = '/';
    }
  }
}
