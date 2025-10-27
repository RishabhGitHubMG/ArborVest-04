import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../components/button';
import { CardComponent } from '../components/card';
import { BadgeComponent } from '../components/badge';

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [CommonModule, ButtonComponent, CardComponent, BadgeComponent],
  template: `
<main class="min-h-screen">
  <div class="container mx-auto px-4 py-12">
    <!-- Header -->
    <div class="text-center mb-12">
      <h1 class="text-h1 text-ink mb-4">Transparent, Low Fees</h1>
      <p class="text-lg text-muted max-w-2xl mx-auto">Our fees are among the lowest in the industry. Know exactly what you're paying, with no hidden charges.</p>
    </div>

    <!-- Fee Structure -->
    <section class="mb-16">
      <h2 class="text-h2 text-ink mb-8">Fee Breakdown</h2>
      <div class="grid lg:grid-cols-2 gap-8">
        <app-card size="large">
          <h3 class="font-semibold text-ink mb-4">Platform Fee</h3>
          <p class="text-4xl font-bold text-primary mb-2">0%</p>
          <p class="text-muted mb-6">No account management or trading fees. Invest as much or as little as you want.</p>
          <ul class="space-y-2 text-sm text-ink">
            <li class="flex gap-2">
              <span class="text-accent font-bold">✓</span>
              <span>Unlimited deposits and withdrawals</span>
            </li>
            <li class="flex gap-2">
              <span class="text-accent font-bold">✓</span>
              <span>No monthly minimums</span>
            </li>
            <li class="flex gap-2">
              <span class="text-accent font-bold">✓</span>
              <span>No inactivity fees</span>
            </li>
          </ul>
        </app-card>

        <app-card size="large">
          <h3 class="font-semibold text-ink mb-4">Portfolio Fees</h3>
          <p class="text-4xl font-bold text-primary mb-2">0.35% - 0.45%</p>
          <p class="text-muted mb-6">Annual fee charged on assets under management. Varies by portfolio.</p>
          <ul class="space-y-2 text-sm text-ink">
            <li class="flex gap-2">
              <span class="text-accent font-bold">✓</span>
              <span>Includes fund operating expenses</span>
            </li>
            <li class="flex gap-2">
              <span class="text-accent font-bold">✓</span>
              <span>Automatic rebalancing included</span>
            </li>
            <li class="flex gap-2">
              <span class="text-accent font-bold">✓</span>
              <span>Tax-efficient strategies</span>
            </li>
          </ul>
        </app-card>
      </div>
    </section>

    <!-- Fee Calculator -->
    <section class="mb-16">
      <h2 class="text-h2 text-ink mb-8">Fee Calculator</h2>
      <div class="grid lg:grid-cols-2 gap-8">
        <div class="space-y-6">
          <div>
            <label class="block text-sm font-semibold text-ink mb-2">Average Balance</label>
            <input
              type="number"
              [value]="averageBalance()"
              (input)="onAverageBalanceChange($event)"
              class="input-field w-full"
              placeholder="$5,000"
            />
          </div>

          <div>
            <label class="block text-sm font-semibold text-ink mb-2">Monthly Investment</label>
            <input
              type="number"
              [value]="monthlyInvestment()"
              (input)="onMonthlyInvestmentChange($event)"
              class="input-field w-full"
              placeholder="$100"
            />
          </div>

          <div>
            <label class="block text-sm font-semibold text-ink mb-2">Portfolio Fee Rate</label>
            <select class="input-field w-full">
              <option>0.35% (Green Economy)</option>
              <option>0.40% (Healthcare)</option>
              <option>0.45% (Global Tech)</option>
            </select>
          </div>
        </div>

        <app-card size="large">
          <h3 class="font-semibold text-ink mb-6">Annual Cost Estimate</h3>

          <div class="space-y-4 mb-6">
            <div class="flex justify-between">
              <span class="text-muted">Total Assets (12 months)</span>
              <span class="font-semibold text-ink">\${{ formatCurrency(totalAssets()) }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-muted">Portfolio Fee (0.35%)</span>
              <span class="font-semibold text-danger">-\${{ formatCurrency(annualFee()) }}</span>
            </div>
            <div class="border-t border-ink/10 pt-4 flex justify-between">
              <span class="font-semibold text-ink">Net Cost per Month</span>
              <span class="font-bold text-lg text-ink">\${{ formatCurrency(monthlyFee()) }}</span>
            </div>
          </div>

          <p class="text-xs text-muted">*Estimate based on current inputs. Actual fees may vary based on market performance and investment changes.</p>
        </app-card>
      </div>
    </section>

    <!-- Portfolio Comparison -->
    <section class="mb-16">
      <h2 class="text-h2 text-ink mb-8">Portfolio Fee Comparison</h2>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="border-b border-ink/10">
            <tr>
              <th class="text-left py-3 text-ink font-semibold">Portfolio</th>
              <th class="text-right py-3 text-ink font-semibold">Annual Fee</th>
              <th class="text-right py-3 text-ink font-semibold">Est. Annual Cost*</th>
              <th class="text-right py-3 text-ink font-semibold">vs. Index Funds</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-ink/5 hover:bg-surface">
              <td class="py-4 text-ink font-semibold">Green Economy</td>
              <td class="text-right py-4">0.35%</td>
              <td class="text-right py-4">\$17.50</td>
              <td class="text-right py-4 text-accent">-0.10%</td>
            </tr>
            <tr class="border-b border-ink/5 hover:bg-surface">
              <td class="py-4 text-ink font-semibold">Healthcare Innovation</td>
              <td class="text-right py-4">0.40%</td>
              <td class="text-right py-4">\$20.00</td>
              <td class="text-right py-4 text-accent">-0.05%</td>
            </tr>
            <tr class="hover:bg-surface">
              <td class="py-4 text-ink font-semibold">Global Tech</td>
              <td class="text-right py-4">0.45%</td>
              <td class="text-right py-4">\$22.50</td>
              <td class="text-right py-4 text-accent">+0.00%</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="text-xs text-muted mt-4">*Based on \$5,000 average balance. Your actual costs will depend on your balance and investments.</p>
    </section>

    <!-- FAQ -->
    <section>
      <h2 class="text-h2 text-ink mb-8">Fee FAQs</h2>
      <div class="space-y-6">
        <div>
          <h3 class="font-semibold text-ink mb-2">Are there hidden fees?</h3>
          <p class="text-muted">No. We charge only the portfolio annual fee and no other costs. All fees are clearly displayed.</p>
        </div>
        <div class="border-t border-ink/10 pt-6">
          <h3 class="font-semibold text-ink mb-2">When are fees charged?</h3>
          <p class="text-muted">Annual portfolio fees are charged daily and deducted from your account. You can see fees in your transaction history.</p>
        </div>
        <div class="border-t border-ink/10 pt-6">
          <h3 class="font-semibold text-ink mb-2">What if I withdraw early?</h3>
          <p class="text-muted">No early withdrawal penalties. You can withdraw your funds anytime. Fees are only charged on assets you hold.</p>
        </div>
        <div class="border-t border-ink/10 pt-6">
          <h3 class="font-semibold text-ink mb-2">How do fees compare to competitors?</h3>
          <p class="text-muted">Our fees are 0.1-0.3% lower than traditional advisors and comparable to leading robo-advisors.</p>
        </div>
      </div>
    </section>
  </div>
</main>
  `,
})
export class PricingPage {
  averageBalance = signal(5000);
  monthlyInvestment = signal(100);

  totalAssets = () => this.averageBalance() + (this.monthlyInvestment() * 6);
  annualFee = () => (this.totalAssets() * 0.0035);
  monthlyFee = () => this.annualFee() / 12;

  formatCurrency(amount: number): string {
    return amount.toFixed(2);
  }

  onAverageBalanceChange(event: Event) {
    const value = parseFloat((event.target as HTMLInputElement).value) || 0;
    this.averageBalance.set(value);
  }

  onMonthlyInvestmentChange(event: Event) {
    const value = parseFloat((event.target as HTMLInputElement).value) || 0;
    this.monthlyInvestment.set(value);
  }
}
