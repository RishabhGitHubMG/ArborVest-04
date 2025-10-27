import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../components/button';
import { CardComponent } from '../components/card';
import { FormFieldComponent } from '../components/form-field';

@Component({
  selector: 'app-how-it-works',
  standalone: true,
  imports: [CommonModule, ButtonComponent, CardComponent, FormFieldComponent],
  template: `
<main class="min-h-screen">
  <div class="container mx-auto px-4 py-12">
    <!-- Header -->
    <div class="text-center mb-12">
      <h1 class="text-h1 text-ink mb-4">How Micro-Investing Works</h1>
      <p class="text-lg text-muted max-w-2xl mx-auto">A simple 6-step process to start investing with small amounts and build wealth consistently over time.</p>
    </div>

    <!-- Steps Section -->
    <section class="mb-16">
      <div class="space-y-8">
        <!-- Step 1 -->
        <div class="grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <div class="flex items-center gap-4 mb-4">
              <div class="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xl">1</div>
              <h2 class="text-h2 text-ink">Create Your Account</h2>
            </div>
            <p class="text-muted mb-4">Sign up with your email and set a password. Takes less than 2 minutes. No credit card required to explore.</p>
            <ul class="space-y-2 text-sm text-ink">
              <li class="flex gap-2">
                <span class="text-accent font-bold">✓</span>
                <span>Email verification for security</span>
              </li>
              <li class="flex gap-2">
                <span class="text-accent font-bold">✓</span>
                <span>Choose your region and currency</span>
              </li>
              <li class="flex gap-2">
                <span class="text-accent font-bold">✓</span>
                <span>Set up your security preferences</span>
              </li>
            </ul>
          </div>
          <div class="bg-gradient-to-br from-primary/10 to-accent/10 rounded-[var(--r-lg)] h-64 flex items-center justify-center text-muted">
            Step 1 Illustration
          </div>
        </div>

        <!-- Step 2 -->
        <div class="grid lg:grid-cols-2 gap-8 items-center lg:flex-row-reverse">
          <div class="lg:order-2">
            <div class="flex items-center gap-4 mb-4">
              <div class="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xl">2</div>
              <h2 class="text-h2 text-ink">Complete Risk Assessment</h2>
            </div>
            <p class="text-muted mb-4">Answer 3-4 simple questions about your investment goals and risk tolerance. We'll recommend portfolios tailored to you.</p>
            <ul class="space-y-2 text-sm text-ink">
              <li class="flex gap-2">
                <span class="text-accent font-bold">✓</span>
                <span>Investment timeline questions</span>
              </li>
              <li class="flex gap-2">
                <span class="text-accent font-bold">✓</span>
                <span>Risk tolerance assessment</span>
              </li>
              <li class="flex gap-2">
                <span class="text-accent font-bold">✓</span>
                <span>Personalized portfolio recommendations</span>
              </li>
            </ul>
          </div>
          <div class="bg-gradient-to-br from-accent/10 to-primary/10 rounded-[var(--r-lg)] h-64 flex items-center justify-center text-muted lg:order-1">
            Step 2 Illustration
          </div>
        </div>

        <!-- Step 3 -->
        <div class="grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <div class="flex items-center gap-4 mb-4">
              <div class="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xl">3</div>
              <h2 class="text-h2 text-ink">Add Funds</h2>
            </div>
            <p class="text-muted mb-4">Link your bank account or credit card to fund your investing account. Start with as little as \$1.</p>
            <ul class="space-y-2 text-sm text-ink">
              <li class="flex gap-2">
                <span class="text-accent font-bold">✓</span>
                <span>Bank transfer (3-5 business days)</span>
              </li>
              <li class="flex gap-2">
                <span class="text-accent font-bold">✓</span>
                <span>Credit/debit card (instant)</span>
              </li>
              <li class="flex gap-2">
                <span class="text-accent font-bold">✓</span>
                <span>Set up automatic deposits</span>
              </li>
            </ul>
          </div>
          <div class="bg-gradient-to-br from-primary/10 to-success/10 rounded-[var(--r-lg)] h-64 flex items-center justify-center text-muted">
            Step 3 Illustration
          </div>
        </div>

        <!-- Step 4 -->
        <div class="grid lg:grid-cols-2 gap-8 items-center lg:flex-row-reverse">
          <div class="lg:order-2">
            <div class="flex items-center gap-4 mb-4">
              <div class="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xl">4</div>
              <h2 class="text-h2 text-ink">Choose Your Portfolio</h2>
            </div>
            <p class="text-muted mb-4">Browse our 30+ curated portfolios or invest in the recommended ones. Each portfolio is diversified and professionally managed.</p>
            <ul class="space-y-2 text-sm text-ink">
              <li class="flex gap-2">
                <span class="text-accent font-bold">✓</span>
                <span>Themed portfolios (Green, Tech, Healthcare)</span>
              </li>
              <li class="flex gap-2">
                <span class="text-accent font-bold">✓</span>
                <span>Diversified holdings in each portfolio</span>
              </li>
              <li class="flex gap-2">
                <span class="text-accent font-bold">✓</span>
                <span>Transparent fees and performance</span>
              </li>
            </ul>
          </div>
          <div class="bg-gradient-to-br from-success/10 to-accent/10 rounded-[var(--r-lg)] h-64 flex items-center justify-center text-muted lg:order-1">
            Step 4 Illustration
          </div>
        </div>

        <!-- Step 5 -->
        <div class="grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <div class="flex items-center gap-4 mb-4">
              <div class="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xl">5</div>
              <h2 class="text-h2 text-ink">Invest & Automate</h2>
            </div>
            <p class="text-muted mb-4">Make a one-time investment or set up recurring investments to automatically grow your portfolio every week, month, or quarter.</p>
            <ul class="space-y-2 text-sm text-ink">
              <li class="flex gap-2">
                <span class="text-accent font-bold">✓</span>
                <span>One-time investments available</span>
              </li>
              <li class="flex gap-2">
                <span class="text-accent font-bold">✓</span>
                <span>Recurring investments (weekly to yearly)</span>
              </li>
              <li class="flex gap-2">
                <span class="text-accent font-bold">✓</span>
                <span>Pause or cancel anytime, no penalties</span>
              </li>
            </ul>
          </div>
          <div class="bg-gradient-to-br from-primary/10 to-accent/10 rounded-[var(--r-lg)] h-64 flex items-center justify-center text-muted">
            Step 5 Illustration
          </div>
        </div>

        <!-- Step 6 -->
        <div class="grid lg:grid-cols-2 gap-8 items-center lg:flex-row-reverse">
          <div class="lg:order-2">
            <div class="flex items-center gap-4 mb-4">
              <div class="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xl">6</div>
              <h2 class="text-h2 text-ink">Track & Grow</h2>
            </div>
            <p class="text-muted mb-4">Monitor your portfolio performance, get insights, and receive educational tips. Watch your wealth grow over time.</p>
            <ul class="space-y-2 text-sm text-ink">
              <li class="flex gap-2">
                <span class="text-accent font-bold">✓</span>
                <span>Real-time portfolio dashboard</span>
              </li>
              <li class="flex gap-2">
                <span class="text-accent font-bold">✓</span>
                <span>Performance tracking and analytics</span>
              </li>
              <li class="flex gap-2">
                <span class="text-accent font-bold">✓</span>
                <span>Educational insights and tips</span>
              </li>
            </ul>
          </div>
          <div class="bg-gradient-to-br from-accent/10 to-success/10 rounded-[var(--r-lg)] h-64 flex items-center justify-center text-muted lg:order-1">
            Step 6 Illustration
          </div>
        </div>
      </div>
    </section>

    <!-- Interactive Demo -->
    <section class="mb-16">
      <h2 class="text-h2 text-ink mb-8">Try Our Calculator</h2>
      <div class="grid lg:grid-cols-2 gap-8">
        <div class="space-y-4">
          <app-form-field
            label="Monthly Investment"
            type="number"
            [value]="monthlyInvestment().toString()"
            placeholder="\$100"
            (blur)="updateMonthlyInvestment(\$event)"
          />

          <div>
            <label class="block text-sm font-semibold text-ink mb-3">Portfolio Type</label>
            <div class="space-y-2">
              <label class="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="portfolio"
                  [checked]="selectedPortfolio() === 'balanced'"
                  (change)="setSelectedPortfolio('balanced')"
                  class="w-4 h-4"
                />
                <span class="text-sm text-ink">Balanced (0.35% fee)</span>
              </label>
              <label class="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="portfolio"
                  [checked]="selectedPortfolio() === 'growth'"
                  (change)="setSelectedPortfolio('growth')"
                  class="w-4 h-4"
                />
                <span class="text-sm text-ink">Growth (0.45% fee)</span>
              </label>
            </div>
          </div>

          <app-form-field
            label="Investment Period (Years)"
            type="number"
            [value]="investmentPeriod().toString()"
            placeholder="10"
            (blur)="updateInvestmentPeriod(\$event)"
          />
        </div>

        <app-card size="large">
          <h3 class="font-semibold text-ink mb-4">Projection</h3>

          <div class="space-y-3 mb-6">
            <div class="flex justify-between">
              <span class="text-muted">Total Invested:</span>
              <span class="font-semibold text-ink">\${{ (monthlyInvestment() * 12 * investmentPeriod()).toFixed(2) }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-muted">Estimated Fee:</span>
              <span class="font-semibold text-danger">-\${{ (monthlyInvestment() * 12 * investmentPeriod() * getFeeRate() / 100).toFixed(2) }}</span>
            </div>
            <div class="flex justify-between pt-3 border-t border-ink/10">
              <span class="text-muted">Projected Value:</span>
              <span class="font-semibold text-accent text-lg">\${{ (monthlyInvestment() * 12 * investmentPeriod() * 1.08).toFixed(2) }}</span>
            </div>
          </div>

          <p class="text-xs text-muted">*Projections assume 8% annual return and don't account for market volatility or taxes.</p>
        </app-card>
      </div>
    </section>

    <!-- Key Benefits -->
    <section class="bg-gradient-to-r from-primary/10 to-accent/10 rounded-[var(--r-lg)] p-8 mb-12">
      <h2 class="text-h2 text-ink mb-6">Why Micro-Investing Works</h2>
      <div class="grid sm:grid-cols-2 gap-6">
        <div>
          <h3 class="font-semibold text-ink mb-2">Removes Barriers to Entry</h3>
          <p class="text-muted text-sm">Start with as little as \$1. No minimum balance requirements. Fractional shares mean every dollar counts.</p>
        </div>
        <div>
          <h3 class="font-semibold text-ink mb-2">Builds Consistent Habits</h3>
          <p class="text-muted text-sm">Automatic investing turns saving into a habit. Set it and forget it, and watch your wealth grow systematically.</p>
        </div>
        <div>
          <h3 class="font-semibold text-ink mb-2">Reduces Single-Stock Risk</h3>
          <p class="text-muted text-sm">Curated portfolios keep you diversified. No need to pick individual stocks or understand complex strategies.</p>
        </div>
        <div>
          <h3 class="font-semibold text-ink mb-2">Transparent Pricing</h3>
          <p class="text-muted text-sm">Know exactly what you're paying. Low fees and no hidden costs. Compare all portfolios side-by-side.</p>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <div class="text-center">
      <h2 class="text-2xl font-bold text-ink mb-4">Ready to get started?</h2>
      <p class="text-muted mb-6">Open your account and start investing in under 3 minutes.</p>
      <app-button variant="primary" size="lg">Create Account</app-button>
    </div>
  </div>
</main>
  `,
})
export class HowItWorksPage {
  monthlyInvestment = signal(100);
  selectedPortfolio = signal<'balanced' | 'growth'>('balanced');
  investmentPeriod = signal(10);

  updateMonthlyInvestment(event: Event) {
    const value = parseFloat((event.target as HTMLInputElement).value);
    if (!isNaN(value)) this.monthlyInvestment.set(value);
  }

  updateInvestmentPeriod(event: Event) {
    const value = parseFloat((event.target as HTMLInputElement).value);
    if (!isNaN(value)) this.investmentPeriod.set(value);
  }

  getFeeRate(): number {
    return this.selectedPortfolio() === 'balanced' ? 0.35 : 0.45;
  }

  setSelectedPortfolio(portfolio: 'balanced' | 'growth') {
    this.selectedPortfolio.set(portfolio);
  }
}
