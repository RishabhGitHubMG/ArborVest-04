import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonComponent } from '../components/button';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink, ButtonComponent],
  template: `
<main class="min-h-screen flex items-center justify-center px-4">
  <div class="text-center">
    <h1 class="text-6xl font-bold text-primary mb-2">404</h1>
    <h2 class="text-2xl font-semibold text-ink mb-4">Page Not Found</h2>
    <p class="text-muted mb-8 max-w-md">Sorry, the page you're looking for doesn't exist or has been moved.</p>
    <app-button variant="primary" [routerLink]="'/'">Back to Home</app-button>
  </div>
</main>
  `,
})
export class NotFoundPage {}
