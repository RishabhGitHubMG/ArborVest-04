import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../components/button';
import { FormFieldComponent } from '../components/form-field';

@Component({
  selector: 'app-onboarding',
  standalone: true,
  imports: [CommonModule, ButtonComponent, FormFieldComponent],
  template: `
<main class="min-h-screen bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center px-4">
  <div class="bg-surface rounded-[var(--r-lg)] shadow-lg p-8 max-w-md w-full">
    <!-- Progress -->
    <div class="flex gap-2 mb-8">
      <div [class.bg-primary]="step() >= 1" [class.bg-muted]="step() < 1" class="h-1 flex-1 rounded-full"></div>
      <div [class.bg-primary]="step() >= 2" [class.bg-muted]="step() < 2" class="h-1 flex-1 rounded-full"></div>
      <div [class.bg-primary]="step() >= 3" [class.bg-muted]="step() < 3" class="h-1 flex-1 rounded-full"></div>
      <div [class.bg-primary]="step() >= 4" [class.bg-muted]="step() < 4" class="h-1 flex-1 rounded-full"></div>
    </div>

    <!-- Step 1: Welcome -->
    <div *ngIf="step() === 1">
      <h2 class="text-2xl font-bold text-ink mb-2">Welcome to ArborVest!</h2>
      <p class="text-muted mb-6">Let's set up your account in 4 easy steps.</p>

      <app-form-field label="Country/Region" [required]="true" />
      <select class="input-field w-full mb-6">
        <option selected>United States</option>
        <option>Canada</option>
        <option>UK</option>
      </select>

      <app-form-field label="Currency" [required]="true" />
      <select class="input-field w-full mb-6">
        <option selected>USD</option>
        <option>CAD</option>
        <option>GBP</option>
      </select>

      <app-button variant="primary" size="md" [fullWidth]="true" (click)="nextStep()">Continue</app-button>
    </div>

    <!-- Step 2: Risk Profile -->
    <div *ngIf="step() === 2">
      <h2 class="text-2xl font-bold text-ink mb-2">What's your investing style?</h2>
      <p class="text-muted mb-6">This helps us recommend suitable portfolios.</p>

      <div class="space-y-3 mb-6">
        <label class="p-3 border border-primary/50 rounded-[var(--r-md)] cursor-pointer hover:bg-primary/5 bg-primary/5">
          <input type="radio" name="risk" value="conservative" checked class="w-4 h-4" />
          <span class="ml-2 font-semibold text-ink">Conservative</span>
          <p class="text-xs text-muted mt-1">Preserve wealth, lower returns</p>
        </label>

        <label class="p-3 border border-ink/20 rounded-[var(--r-md)] cursor-pointer hover:bg-surface">
          <input type="radio" name="risk" value="balanced" class="w-4 h-4" />
          <span class="ml-2 font-semibold text-ink">Balanced</span>
          <p class="text-xs text-muted mt-1">Mix of growth and stability</p>
        </label>

        <label class="p-3 border border-ink/20 rounded-[var(--r-md)] cursor-pointer hover:bg-surface">
          <input type="radio" name="risk" value="growth" class="w-4 h-4" />
          <span class="ml-2 font-semibold text-ink">Growth</span>
          <p class="text-xs text-muted mt-1">Higher returns, more volatility</p>
        </label>
      </div>

      <div class="flex gap-3">
        <app-button variant="outline" size="md" [fullWidth]="true" (click)="prevStep()">Back</app-button>
        <app-button variant="primary" size="md" [fullWidth]="true" (click)="nextStep()">Continue</app-button>
      </div>
    </div>

    <!-- Step 3: Funding -->
    <div *ngIf="step() === 3">
      <h2 class="text-2xl font-bold text-ink mb-2">How would you like to fund?</h2>
      <p class="text-muted mb-6">Choose between demo or real funds.</p>

      <div class="space-y-3 mb-6">
        <label class="p-3 border border-primary/50 rounded-[var(--r-md)] cursor-pointer hover:bg-primary/5 bg-primary/5">
          <input type="radio" name="funding" value="demo" checked class="w-4 h-4" />
          <span class="ml-2 font-semibold text-ink">Demo Mode</span>
          <p class="text-xs text-muted mt-1">Simulated funds for learning</p>
        </label>

        <label class="p-3 border border-ink/20 rounded-[var(--r-md)] cursor-pointer hover:bg-surface">
          <input type="radio" name="funding" value="real" class="w-4 h-4" />
          <span class="ml-2 font-semibold text-ink">Link Bank Account</span>
          <p class="text-xs text-muted mt-1">Invest with real money</p>
        </label>
      </div>

      <div class="flex gap-3">
        <app-button variant="outline" size="md" [fullWidth]="true" (click)="prevStep()">Back</app-button>
        <app-button variant="primary" size="md" [fullWidth]="true" (click)="nextStep()">Continue</app-button>
      </div>
    </div>

    <!-- Step 4: Complete -->
    <div *ngIf="step() === 4">
      <h2 class="text-2xl font-bold text-ink mb-2">You're all set!</h2>
      <p class="text-muted mb-6">Your account is ready. Let's go to your dashboard.</p>

      <app-button variant="primary" size="md" [fullWidth]="true">Go to Dashboard</app-button>
    </div>
  </div>
</main>
  `,
})
export class OnboardingPage {
  step = signal(1);

  nextStep() {
    if (this.step() < 4) this.step.update(s => s + 1);
  }

  prevStep() {
    if (this.step() > 1) this.step.update(s => s - 1);
  }
}
