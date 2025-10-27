import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ButtonComponent } from '../components/button';
import { CardComponent } from '../components/card';
import { BadgeComponent } from '../components/badge';
import { SparklineChartComponent } from '../components/sparkline-chart';
import { MOCK_PORTFOLIOS } from '../models/portfolio.model';
import { MOCK_TRANSACTIONS, MOCK_RECURRING_INVESTMENTS } from '../models/user.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonComponent, CardComponent, BadgeComponent, SparklineChartComponent],
  template: `
<main class="min-h-screen">
  <div class="container mx-auto px-4 py-8">
    <!-- Header -->
    <div class="mb-8">
      <h1 class="text-h1 text-ink">Your Portfolio</h1>
      <p class="text-muted">Monitor your investments and track your progress</p>
    </div>

    <!-- Summary Card -->
    <app-card size="large" class="mb-8 bg-gradient-to-r from-primary/5 to-accent/5">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <div>
          <p class="text-muted text-sm mb-2">Total Balance</p>
          <p class="text-4xl font-bold text-ink">$1,250.00</p>
          <p class="text-sm text-accent mt-1">+$150.00 (13.7%)</p>
        </div>
        <div>
          <p class="text-muted text-sm mb-2">Invested Amount</p>
          <p class="text-3xl font-bold text-ink">$1,000.00</p>
          <p class="text-sm text-muted mt-1">In 2 portfolios</p>
        </div>
        <div>
          <p class="text-muted text-sm mb-2">Cash Available</p>
          <p class="text-3xl font-bold text-ink">$250.00</p>
          <p class="text-sm text-muted mt-1">Ready to invest</p>
        </div>
        <div>
          <p class="text-muted text-sm mb-2">30-Day Change</p>
          <p class="text-3xl font-bold text-accent">+4.2%</p>
          <p class="text-sm text-muted mt-1">vs. index</p>
        </div>
      </div>

      <div class="flex flex-col sm:flex-row gap-3 pt-6 border-t border-ink/10">
        <app-button variant="primary" size="md">Deposit Funds</app-button>
        <app-button variant="outline" size="md">Withdraw</app-button>
        <app-button variant="outline" size="md">Invest Now</app-button>
      </div>
    </app-card>

    <!-- Main Content -->
    <div class="grid lg:grid-cols-3 gap-8 mb-8">
      <!-- Left Column: Portfolios -->
      <div class="lg:col-span-2">
        <h2 class="text-h3 text-ink mb-4">Your Portfolios</h2>
        <div class="space-y-4">
          <ng-container *ngFor="let portfolio of userPortfolios">
            <app-card>
              <div class="flex items-start justify-between mb-3">
                <div>
                  <h3 class="font-semibold text-ink">{{ portfolio.name }}</h3>
                  <p class="text-sm text-muted">{{ portfolio.shares }} shares</p>
                </div>
                <div class="text-right">
                  <p class="text-lg font-bold text-ink">{{ formatCurrency(portfolio.value) }}</p>
                  <p class="text-sm" [class.text-accent]="portfolio.pl >= 0" [class.text-danger]="portfolio.pl < 0">
                    {{ portfolio.pl >= 0 ? '+' : '' }}{{ formatCurrency(portfolio.pl) }}
                  </p>
                </div>
              </div>

              <div class="mb-3">
                <app-sparkline-chart
                  [data]="[100, 120, 115, 130, 140, 145]"
                  color="hsl(var(--primary))"
                  cssClass="w-full h-12"
                />
              </div>

              <div class="flex gap-2">
                <app-button variant="ghost" size="md">View Details</app-button>
                <app-button variant="ghost" size="md">Add Funds</app-button>
                <app-button variant="ghost" size="md">Edit</app-button>
              </div>
            </app-card>
          </ng-container>
        </div>
      </div>

      <!-- Right Column: Recent Activity & Insights -->
      <div class="space-y-8">
        <!-- Recent Transactions -->
        <div>
          <h2 class="text-h3 text-ink mb-4">Recent Activity</h2>
          <div class="space-y-2 max-h-96 overflow-y-auto">
            <ng-container *ngFor="let transaction of recentTransactions">
              <div class="p-3 bg-surface rounded-[var(--r-md)] hover:bg-bg transition">
                <div class="flex items-center justify-between mb-1">
                  <p class="font-semibold text-sm text-ink">{{ transaction.description }}</p>
                  <span class="text-sm font-bold" [class.text-accent]="transaction.type === 'dividend'" [class.text-danger]="transaction.type === 'fee'">
                    {{ transaction.type === 'deposit' || transaction.type === 'dividend' ? '+' : '' }}{{ formatCurrency(Math.abs(transaction.amount)) }}
                  </span>
                </div>
                <p class="text-xs text-muted">{{ transaction.date | date: 'short' }}</p>
              </div>
            </ng-container>
          </div>
        </div>

        <!-- Quick Insights -->
        <div>
          <h2 class="text-h3 text-ink mb-4">Insights</h2>
          <div class="space-y-3">
            <app-card>
              <p class="font-semibold text-sm text-ink mb-1">💡 Tip</p>
              <p class="text-xs text-muted">Diversify further by adding a tech portfolio to balance your green energy holdings.</p>
            </app-card>
            <app-card>
              <p class="font-semibold text-sm text-ink mb-1">🎯 Goal</p>
              <p class="text-xs text-muted">You're on track! At your current pace, you'll reach $5,000 in 18 months.</p>
            </app-card>
            <app-card>
              <p class="font-semibold text-sm text-ink mb-1">📚 Learn</p>
              <p class="text-xs text-muted">Read about portfolio rebalancing to maximize long-term returns.</p>
            </app-card>
          </div>
        </div>
      </div>
    </div>

    <!-- Recurring Investments -->
    <div class="mb-8">
      <h2 class="text-h3 text-ink mb-4">Recurring Investments</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ng-container *ngFor="let recurring of recurringInvestments">
          <app-card>
            <div class="flex items-start justify-between mb-3">
              <div>
                <h3 class="font-semibold text-ink">{{ recurring.portfolioName }}</h3>
                <p class="text-sm text-muted capitalize">{{ recurring.frequency }} • {{ recurring.status === 'active' ? 'Active' : 'Paused' }}</p>
              </div>
              <app-badge [variant]="recurring.status === 'active' ? 'success' : 'muted'">
                {{ recurring.status | titlecase }}
              </app-badge>
            </div>

            <div class="space-y-2 mb-4 pb-4 border-b border-ink/10">
              <div class="flex justify-between text-sm">
                <span class="text-muted">Amount</span>
                <span class="font-semibold text-ink">{{ formatCurrency(recurring.amount) }}</span>
              </div>
              <div class="flex justify-between text-sm">
                <span class="text-muted">Next execution</span>
                <span class="font-semibold text-ink">{{ recurring.nextExecutionDate | date: 'short' }}</span>
              </div>
              <div class="flex justify-between text-sm">
                <span class="text-muted">Total invested</span>
                <span class="font-semibold text-accent">{{ formatCurrency(recurring.totalInvested) }}</span>
              </div>
            </div>

            <div class="flex gap-2">
              <app-button variant="ghost" size="md" class="flex-1">Edit</app-button>
              <app-button variant="ghost" size="md" class="flex-1">{{ recurring.status === 'active' ? 'Pause' : 'Resume' }}</app-button>
            </div>
          </app-card>
        </ng-container>
      </div>
    </div>
  </div>
</main>
  `,
})
export class DashboardPage {
  Math = Math;

  userPortfolios = [
    {
      name: 'Green Economy',
      shares: 5.25,
      value: 625.00,
      cost_basis: 525.00,
      pl: 100.00,
      pl_percentage: 19.05,
    },
    {
      name: 'Global Tech',
      shares: 2.75,
      value: 625.00,
      cost_basis: 475.00,
      pl: 150.00,
      pl_percentage: 31.58,
    },
  ];

  recentTransactions = MOCK_TRANSACTIONS;
  recurringInvestments = MOCK_RECURRING_INVESTMENTS;

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  }
}
