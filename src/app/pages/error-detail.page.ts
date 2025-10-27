import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ErrorLoggerService } from '../services/error-logger.service';
import { HeaderComponent } from '../components/header';
import { FooterComponent } from '../components/footer';

@Component({
  selector: 'app-error-detail-page',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, FooterComponent],
  template: `
    <app-header></app-header>
    <main class="min-h-screen bg-surface py-12 px-4">
      <div class="max-w-2xl mx-auto">
        <!-- Error Not Found -->
        <div *ngIf="!errorEntry" class="text-center py-12">
          <h1 class="text-3xl font-bold text-ink mb-4">Error Not Found</h1>
          <p class="text-muted mb-8">The error ID "{{ errorId }}" could not be found in our logs.</p>
          <button (click)="goBack()" class="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition">
            Go Back
          </button>
        </div>

        <!-- Error Details -->
        <div *ngIf="errorEntry" class="space-y-6">
          <div class="bg-danger/10 border border-danger rounded-lg p-6">
            <div class="flex items-start gap-4">
              <div class="flex-shrink-0">
                <svg class="w-8 h-8 text-danger" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clip-rule="evenodd"></path>
                </svg>
              </div>
              <div class="flex-1">
                <h1 class="text-2xl font-bold text-danger">{{ errorEntry.message }}</h1>
                <p class="text-sm text-muted mt-1">Error ID: {{ errorEntry.id }}</p>
                <p class="text-sm text-muted">Session ID: {{ errorEntry.sessionId }}</p>
              </div>
            </div>
          </div>

          <!-- Error Metadata -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="bg-surface-secondary rounded-lg p-4">
              <h3 class="text-sm font-semibold text-ink mb-2">Timestamp</h3>
              <p class="text-sm text-muted">{{ errorEntry.timestamp | date: 'medium' }}</p>
            </div>
            <div class="bg-surface-secondary rounded-lg p-4">
              <h3 class="text-sm font-semibold text-ink mb-2">Level</h3>
              <p class="text-sm font-medium" [ngClass]="getLevelClass(errorEntry.level)">
                {{ errorEntry.level | uppercase }}
              </p>
            </div>
            <div *ngIf="errorEntry.source" class="bg-surface-secondary rounded-lg p-4">
              <h3 class="text-sm font-semibold text-ink mb-2">Source</h3>
              <p class="text-sm text-muted">{{ errorEntry.source }}</p>
            </div>
            <div *ngIf="errorEntry.userId" class="bg-surface-secondary rounded-lg p-4">
              <h3 class="text-sm font-semibold text-ink mb-2">User ID</h3>
              <p class="text-sm text-muted">{{ errorEntry.userId }}</p>
            </div>
          </div>

          <!-- Stack Trace -->
          <div *ngIf="errorEntry.stackTrace" class="bg-surface-secondary rounded-lg p-4">
            <h3 class="text-sm font-semibold text-ink mb-3">Stack Trace</h3>
            <pre class="text-xs text-muted overflow-auto max-h-64 p-3 bg-surface rounded border border-ink/10">{{ errorEntry.stackTrace }}</pre>
          </div>

          <!-- Context -->
          <div *ngIf="errorEntry.context" class="bg-surface-secondary rounded-lg p-4">
            <h3 class="text-sm font-semibold text-ink mb-3">Additional Context</h3>
            <pre class="text-xs text-muted overflow-auto max-h-64 p-3 bg-surface rounded border border-ink/10">{{ errorEntry.context | json }}</pre>
          </div>

          <!-- Actions -->
          <div class="flex gap-3 pt-6 border-t border-ink/10">
            <button (click)="goBack()" class="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition font-medium"
              aria-label="Go back">
              Go Back
            </button>
            <button (click)="copyErrorId()" class="flex-1 px-4 py-2 border border-ink/20 text-ink rounded-lg hover:bg-surface-secondary transition font-medium"
              aria-label="Copy error ID">
              Copy Error ID
            </button>
            <button (click)="downloadErrorLog()" class="flex-1 px-4 py-2 border border-ink/20 text-ink rounded-lg hover:bg-surface-secondary transition font-medium"
              aria-label="Download error details">
              Download Details
            </button>
          </div>

          <!-- Support Info -->
          <div class="bg-info/10 border border-info rounded-lg p-4">
            <h3 class="text-sm font-semibold text-ink mb-2">Need Help?</h3>
            <p class="text-sm text-muted mb-3">If you continue to experience issues, please contact our support team with the error ID above.</p>
            <a href="/support" class="text-primary text-sm font-medium hover:underline">Contact Support</a>
          </div>
        </div>
      </div>
    </main>
    <app-footer></app-footer>
  `,
})
export class ErrorDetailPage implements OnInit {
  errorId: string | null = null;
  errorEntry: any = null;

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private errorLogger = inject(ErrorLoggerService);

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.errorId = params['id'];
      if (this.errorId) {
        this.errorEntry = this.errorLogger.getLogById(this.errorId);
      }
    });
  }

  getLevelClass(level: string): string {
    switch (level) {
      case 'error':
        return 'text-danger';
      case 'warn':
        return 'text-warning';
      case 'info':
        return 'text-info';
      case 'debug':
        return 'text-muted';
      default:
        return 'text-ink';
    }
  }

  goBack(): void {
    this.router.navigate(['/']);
  }

  copyErrorId(): void {
    if (this.errorEntry?.id) {
      navigator.clipboard.writeText(this.errorEntry.id).then(() => {
        alert('Error ID copied to clipboard');
      });
    }
  }

  downloadErrorLog(): void {
    if (this.errorEntry) {
      const json = JSON.stringify(this.errorEntry, null, 2);
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `error-${this.errorEntry.id}.json`;
      a.click();
      URL.revokeObjectURL(url);
    }
  }
}
