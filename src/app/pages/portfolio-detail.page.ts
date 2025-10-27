import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ButtonComponent } from '../components/button';
import { CardComponent } from '../components/card';
import { BadgeComponent } from '../components/badge';
import { TabsComponent, TabComponent } from '../components/tabs';
import { DonutChartComponent } from '../components/donut-chart';
import { LineChartComponent } from '../components/line-chart';
import { FormFieldComponent } from '../components/form-field';
import { ModalComponent } from '../components/modal';
import { MOCK_PORTFOLIOS, Portfolio } from '../models/portfolio.model';

@Component({
  selector: 'app-portfolio-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonComponent, CardComponent, BadgeComponent, TabsComponent, TabComponent, DonutChartComponent, LineChartComponent, FormFieldComponent, ModalComponent],
  template: `
<main class="min-h-screen">
  <div class="container mx-auto px-4 py-8">
    <!-- Header -->
    <div class="mb-8" *ngIf="portfolio">
      <a routerLink="/portfolios" class="text-primary hover:underline text-sm mb-4 inline-block">← Back to portfolios</a>

      <div class="mb-4">
        <h1 class="text-h1 text-ink mb-2">{{ portfolio.name }}</h1>
        <p class="text-lg text-muted">{{ portfolio.mission }}</p>
      </div>

      <div class="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
        <app-badge [variant]="portfolio.riskLevel === 'conservative' ? 'success' : portfolio.riskLevel === 'balanced' ? 'primary' : 'danger'">
          {{ portfolio.riskLevel | titlecase }} Risk
        </app-badge>
        <span class="text-sm text-muted">{{ portfolio.fee }}% annual fee</span>
        <span class="text-sm text-muted">Minimum \${{ portfolio.minInvestment }}</span>
      </div>

      <div class="flex gap-3">
        <app-button variant="primary" size="lg" (click)="openInvestModal()">Invest Now</app-button>
        <app-button variant="outline" size="lg">Add to Watchlist</app-button>
      </div>
    </div>

    <!-- Stats Section -->
    <div class="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-8" *ngIf="portfolio">
      <app-card>
        <p class="text-muted text-sm mb-1">YTD Return</p>
        <p class="text-2xl font-bold text-accent">{{ portfolio.ytdReturn }}%</p>
      </app-card>
      <app-card>
        <p class="text-muted text-sm mb-1">1-Year Return</p>
        <p class="text-2xl font-bold text-accent">{{ portfolio.oneYearReturn }}%</p>
      </app-card>
      <app-card>
        <p class="text-muted text-sm mb-1">3-Year Return</p>
        <p class="text-2xl font-bold text-accent">{{ portfolio.threeYearReturn }}%</p>
      </app-card>
      <app-card>
        <p class="text-muted text-sm mb-1">Annual Fee</p>
        <p class="text-2xl font-bold text-ink">{{ portfolio.fee }}%</p>
      </app-card>
    </div>

    <!-- Tabbed Content -->
    <app-tabs *ngIf="portfolio">
      <app-tab label="Overview">
        <div class="grid lg:grid-cols-2 gap-8">
          <!-- Allocation -->
          <div>
            <h2 class="text-h3 text-ink mb-4">Allocation</h2>
            <app-donut-chart
              [segments]="allocationSegments()"
              ariaLabel="Portfolio allocation donut chart"
            />
          </div>

          <!-- Key Facts -->
          <div>
            <h2 class="text-h3 text-ink mb-4">Key Facts</h2>
            <div class="space-y-4">
              <div class="border-b border-ink/10 pb-4">
                <p class="text-sm text-muted mb-1">Portfolio Strategy</p>
                <p class="text-ink">{{ portfolio.description }}</p>
              </div>

              <div class="border-b border-ink/10 pb-4">
                <p class="text-sm text-muted mb-1">Number of Holdings</p>
                <p class="text-ink font-semibold">{{ portfolio.holdings.length }} stocks and ETFs</p>
              </div>

              <div class="border-b border-ink/10 pb-4">
                <p class="text-sm text-muted mb-1">Risk Assessment</p>
                <p class="text-ink capitalize">{{ portfolio.riskLevel }} risk with {{ portfolio.riskLevel === 'conservative' ? 'stable' : portfolio.riskLevel === 'balanced' ? 'mixed' : 'high' }} growth potential</p>
              </div>

              <div class="border-b border-ink/10 pb-4">
                <p class="text-sm text-muted mb-1">Annual Fee</p>
                <p class="text-ink font-semibold">{{ portfolio.fee }}%</p>
              </div>

              <div *ngIf="portfolio.sustainabilityScore">
                <p class="text-sm text-muted mb-1">Sustainability Score</p>
                <div class="flex items-center gap-2">
                  <div class="flex-1 h-2 bg-ink/10 rounded-full overflow-hidden">
                    <div class="h-full bg-accent transition-all" [style.width.%]="portfolio.sustainabilityScore"></div>
                  </div>
                  <span class="text-ink font-semibold">{{ portfolio.sustainabilityScore }}/100</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </app-tab>

      <app-tab label="Allocations">
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead class="border-b border-ink/10">
              <tr>
                <th class="text-left py-3 text-ink font-semibold">Asset / ETF</th>
                <th class="text-right py-3 text-ink font-semibold">Allocation %</th>
                <th class="text-left py-3 text-ink font-semibold">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let alloc of portfolio.allocations" class="border-b border-ink/5 hover:bg-surface">
                <td class="py-4">
                  <span class="font-semibold text-ink">{{ alloc.name }}</span>
                  <span class="text-muted ml-2">({{ alloc.symbol }})</span>
                </td>
                <td class="text-right py-4">
                  <span class="font-bold text-ink">{{ alloc.percentage }}%</span>
                </td>
                <td class="py-4 text-muted">{{ alloc.description || 'Core holding' }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </app-tab>

      <app-tab label="Performance">
        <div>
          <h2 class="text-h3 text-ink mb-4">6-Month Performance</h2>
          <app-line-chart
            [data]="portfolio.performance"
            ariaLabel="Portfolio performance chart"
          />
        </div>
      </app-tab>

      <app-tab label="Holdings">
        <div>
          <h2 class="text-h3 text-ink mb-4">Top Holdings</h2>
          <div class="overflow-x-auto">
            <table class="w-full text-sm">
              <thead class="border-b border-ink/10">
                <tr>
                  <th class="text-left py-3 text-ink font-semibold">Symbol</th>
                  <th class="text-left py-3 text-ink font-semibold">Name</th>
                  <th class="text-right py-3 text-ink font-semibold">Shares</th>
                  <th class="text-right py-3 text-ink font-semibold">Allocation %</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let holding of portfolio.holdings" class="border-b border-ink/5 hover:bg-surface">
                  <td class="py-4 font-semibold text-ink">{{ holding.symbol }}</td>
                  <td class="py-4 text-ink">{{ holding.name }}</td>
                  <td class="text-right py-4 text-muted">{{ holding.quantity }}</td>
                  <td class="text-right py-4">
                    <span class="font-semibold text-ink">{{ holding.percentage }}%</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </app-tab>

      <app-tab label="FAQ">
        <div class="space-y-6">
          <div>
            <h3 class="font-semibold text-ink mb-2">Is this portfolio suitable for beginners?</h3>
            <p class="text-muted text-sm">Yes, this portfolio is designed with diversification and low volatility in mind, making it suitable for investors of all experience levels.</p>
          </div>

          <div class="border-t border-ink/10 pt-6">
            <h3 class="font-semibold text-ink mb-2">How often is the portfolio rebalanced?</h3>
            <p class="text-muted text-sm">Our portfolios are automatically rebalanced quarterly to maintain the target allocation percentages and manage risk effectively.</p>
          </div>

          <div class="border-t border-ink/10 pt-6">
            <h3 class="font-semibold text-ink mb-2">What is the minimum investment amount?</h3>
            <p class="text-muted text-sm">You can start with as little as \${{ portfolio.minInvestment }}. We support fractional shares, so no amount is too small.</p>
          </div>

          <div class="border-t border-ink/10 pt-6">
            <h3 class="font-semibold text-ink mb-2">Can I sell my shares anytime?</h3>
            <p class="text-muted text-sm">Yes, you can sell your shares in this portfolio at any time during market hours without penalties or restrictions.</p>
          </div>

          <div class="border-t border-ink/10 pt-6">
            <h3 class="font-semibold text-ink mb-2">Are there tax implications?</h3>
            <p class="text-muted text-sm">Capital gains tax applies when you sell shares. We recommend consulting with a tax professional for your specific situation.</p>
          </div>
        </div>
      </app-tab>
    </app-tabs>
  </div>

  <!-- Invest Modal -->
  <app-modal
    [isOpen]="showInvestModal()"
    title="Invest in {{ portfolio?.name }}"
    (closeEvent)="closeInvestModal()"
  >
    <div class="space-y-4">
      <app-form-field
        label="Investment Amount"
        type="number"
        placeholder="Enter amount in USD"
        [value]="investmentAmount()"
      />

      <div>
        <label class="block text-sm font-semibold text-ink mb-3">Investment Type</label>
        <div class="space-y-2">
          <label class="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="type"
              value="one-time"
              [checked]="investmentType() === 'one-time'"
              (change)="setInvestmentType('one-time')"
              class="w-4 h-4"
            />
            <span class="text-sm text-ink">One-time investment</span>
          </label>
          <label class="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="type"
              value="recurring"
              [checked]="investmentType() === 'recurring'"
              (change)="setInvestmentType('recurring')"
              class="w-4 h-4"
            />
            <span class="text-sm text-ink">Set up recurring investment</span>
          </label>
        </div>
      </div>

      <div *ngIf="investmentType() === 'recurring'">
        <label class="block text-sm font-semibold text-ink mb-3">Frequency</label>
        <select class="input-field w-full">
          <option value="">Select frequency</option>
          <option value="weekly">Weekly</option>
          <option value="bi-weekly">Bi-weekly</option>
          <option value="monthly">Monthly</option>
          <option value="quarterly">Quarterly</option>
          <option value="yearly">Yearly</option>
        </select>
      </div>

      <app-card>
        <p class="text-sm text-muted mb-2">Estimated Fee</p>
        <p class="text-lg font-bold text-ink">\$0.00</p>
        <p class="text-xs text-muted mt-2">Based on {{ portfolio?.fee }}% annual fee</p>
      </app-card>

      <div class="flex gap-3 pt-4">
        <app-button variant="primary" size="md" [fullWidth]="true">Confirm Investment</app-button>
        <app-button variant="outline" size="md" [fullWidth]="true" (click)="closeInvestModal()">Cancel</app-button>
      </div>
    </div>
  </app-modal>
</main>
  `,
})
export class PortfolioDetailPage implements OnInit {
  portfolio: Portfolio | null = null;
  showInvestModal = signal(false);
  investmentAmount = signal('');
  investmentType = signal<'one-time' | 'recurring'>('one-time');

  constructor(private route: ActivatedRoute) {}

  allocationSegments() {
    if (!this.portfolio) return [];
    return this.portfolio.allocations.map(a => ({
      label: a.name,
      value: a.percentage,
      color: a.color || '#3b82f6'
    }));
  }

  ngOnInit() {
    this.route.params.subscribe(params => {
      const slug = params['slug'];
      this.portfolio = MOCK_PORTFOLIOS.find(p => p.slug === slug) || null;
    });
  }

  openInvestModal() {
    this.showInvestModal.set(true);
  }

  closeInvestModal() {
    this.showInvestModal.set(false);
  }

  setInvestmentType(type: 'one-time' | 'recurring') {
    this.investmentType.set(type);
  }
}
