import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { ErrorLoggerService } from '../services/error-logger.service';
import { HeaderComponent } from '../components/header';
import { FooterComponent } from '../components/footer';

@Component({
  selector: 'app-error-500-page',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, FooterComponent],
  template: `
    <app-header></app-header>
    <main class="min-h-screen bg-surface py-12 px-4 flex items-center justify-center">
      <div class="max-w-md w-full text-center">
        <!-- Error Icon -->
        <div class="mb-6">
          <svg class="w-24 h-24 mx-auto text-danger" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
              clip-rule="evenodd"></path>
          </svg>
        </div>

        <!-- Error Code -->
        <h1 class="text-6xl font-bold text-danger mb-2">500</h1>

        <!-- Error Title -->
        <h2 class="text-2xl font-semibold text-ink mb-4">Internal Server Error</h2>

        <!-- Error Message -->
        <p class="text-muted mb-6">
          Something unexpected happened. Our team has been notified and is working on a fix.
        </p>

        <!-- Error ID -->
        <div class="bg-surface-secondary rounded-lg p-4 mb-6 text-left">
          <p class="text-xs text-muted mb-1">Error Reference ID</p>
          <p class="text-sm font-mono text-ink break-all">{{ lastErrorId }}</p>
        </div>

        <!-- Actions -->
        <div class="space-y-3">
          <button (click)="goHome()" class="w-full px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition font-medium"
            aria-label="Go to home page">
            Go to Home
          </button>
          <button (click)="retry()" class="w-full px-6 py-3 border border-ink/20 text-ink rounded-lg hover:bg-surface-secondary transition font-medium"
            aria-label="Retry">
            Try Again
          </button>
          <a href="/contact" class="block px-6 py-3 border border-ink/20 text-ink rounded-lg hover:bg-surface-secondary transition font-medium text-center"
            aria-label="Contact support">
            Contact Support
          </a>
        </div>

        <!-- Additional Info -->
        <div class="mt-8 pt-6 border-t border-ink/10">
          <p class="text-xs text-muted mb-3">What you can try:</p>
          <ul class="text-xs text-muted space-y-2 text-left">
            <li>• Refresh the page</li>
            <li>• Clear your browser cache</li>
            <li>• Try again in a few moments</li>
            <li>• Check your internet connection</li>
          </ul>
        </div>
      </div>
    </main>
    <app-footer></app-footer>
  `,
})
export class Error500Page implements OnInit {
  lastErrorId = '';

  private router = inject(Router);
  private errorLogger = inject(ErrorLoggerService);

  ngOnInit(): void {
    const errors = this.errorLogger.getErrors();
    errors.subscribe((errorList) => {
      if (errorList.length > 0) {
        this.lastErrorId = errorList[errorList.length - 1].id;
      }
    });
  }

  goHome(): void {
    this.router.navigate(['/']);
  }

  retry(): void {
    window.location.reload();
  }
}
