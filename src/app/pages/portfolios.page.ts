import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ButtonComponent } from '../components/button';
import { CardComponent } from '../components/card';
import { BadgeComponent } from '../components/badge';
import { ModalComponent } from '../components/modal';
import { MOCK_PORTFOLIOS, Portfolio } from '../models/portfolio.model';

@Component({
  selector: 'app-portfolios',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, ButtonComponent, CardComponent, BadgeComponent, ModalComponent],
  template: `
<main class="min-h-screen">
  <div class="container mx-auto px-4 py-12">
    <!-- Header -->
    <div class="mb-8">
      <h1 class="text-h1 text-ink mb-2">Our Portfolios</h1>
      <p class="text-muted">30+ curated portfolios designed for every investor. Transparent fees, diversified holdings, and clear risk labels.</p>
    </div>

    <!-- Controls -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <div>
        <label class="block text-sm font-semibold text-ink mb-2">Risk Level</label>
        <select
          [(ngModel)]="selectedRisk"
          class="input-field w-full"
          (change)="updateFilters()"
        >
          <option value="">All Levels</option>
          <option value="conservative">Conservative</option>
          <option value="balanced">Balanced</option>
          <option value="growth">Growth</option>
        </select>
      </div>

      <div>
        <label class="block text-sm font-semibold text-ink mb-2">Fee Range</label>
        <select
          [(ngModel)]="selectedFeeRange"
          class="input-field w-full"
          (change)="updateFilters()"
        >
          <option value="">All Fees</option>
          <option value="low">&lt; 0.30%</option>
          <option value="medium">0.30% - 0.50%</option>
          <option value="high">&gt; 0.50%</option>
        </select>
      </div>

      <div>
        <label class="block text-sm font-semibold text-ink mb-2">Sort By</label>
        <select
          [(ngModel)]="sortBy"
          class="input-field w-full"
          (change)="updateFilters()"
        >
          <option value="name">Name</option>
          <option value="risk">Risk Level</option>
          <option value="fee">Fee (Low to High)</option>
          <option value="return">Return (High to Low)</option>
        </select>
      </div>

      <div class="flex items-end">
        <app-button
          variant="outline"
          size="md"
          [fullWidth]="true"
          (click)="resetFilters()"
        >
          Reset Filters
        </app-button>
      </div>
    </div>

    <!-- Compare Tool -->
    <div class="mb-8 p-4 bg-primary/5 rounded-[var(--r-md)] border border-primary/20">
      <div class="flex items-center justify-between">
        <div>
          <p class="font-semibold text-ink">Compare Tool</p>
          <p class="text-sm text-muted">Select up to 3 portfolios to compare side by side</p>
        </div>
        <div class="flex gap-2">
          <span class="text-sm text-muted">Selected: {{ selectedForCompare().length }}/3</span>
          <app-button
            variant="primary"
            size="md"
            [disabled]="selectedForCompare().length === 0"
            (click)="openCompareModal()"
          >
            Compare
          </app-button>
        </div>
      </div>
    </div>

    <!-- Portfolio Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
      <ng-container *ngFor="let portfolio of filteredPortfolios()">
        <app-card
          size="large"
          class="hover:shadow-lg transition transform hover:-translate-y-1 cursor-pointer"
          (click)="toggleCompare(portfolio)"
        >
          <div class="flex items-start justify-between mb-3">
            <h3 class="text-lg font-semibold text-ink">{{ portfolio.name }}</h3>
            <input
              type="checkbox"
              [checked]="isSelected(portfolio.id)"
              (click)="$event.stopPropagation(); toggleCompare(portfolio)"
              class="w-5 h-5 cursor-pointer"
              [disabled]="selectedForCompare().length === 3 && !isSelected(portfolio.id)"
            />
          </div>

          <p class="text-sm text-muted mb-4">{{ portfolio.description }}</p>

          <div class="space-y-2 mb-4">
            <div class="flex items-center justify-between text-sm">
              <span class="text-muted">Risk Level:</span>
              <app-badge
                [variant]="portfolio.riskLevel === 'conservative' ? 'success' : portfolio.riskLevel === 'balanced' ? 'primary' : 'danger'"
              >
                {{ portfolio.riskLevel | titlecase }}
              </app-badge>
            </div>

            <div class="flex items-center justify-between text-sm">
              <span class="text-muted">Annual Fee:</span>
              <span class="font-semibold text-ink">{{ portfolio.fee }}%</span>
            </div>

            <div class="flex items-center justify-between text-sm">
              <span class="text-muted">YTD Return:</span>
              <span class="font-semibold text-accent">{{ portfolio.ytdReturn }}%</span>
            </div>
          </div>

          <div class="pt-4 border-t border-ink/10">
            <p class="text-xs text-muted mb-3">Top allocations:</p>
            <div class="space-y-1 mb-4">
              <ng-container *ngFor="let alloc of portfolio.allocations | slice:0:3">
                <div class="flex items-center justify-between text-xs">
                  <span class="text-ink">{{ alloc.name }}</span>
                  <span class="text-muted">{{ alloc.percentage }}%</span>
                </div>
              </ng-container>
            </div>
          </div>

          <a
            [routerLink]="['/portfolios', portfolio.slug]"
            class="text-primary font-semibold hover:underline text-sm"
            (click)="$event.stopPropagation()"
          >
            View Details →
          </a>
        </app-card>
      </ng-container>
    </div>

    <!-- No results -->
    <div
      *ngIf="filteredPortfolios().length === 0"
      class="text-center py-12"
    >
      <p class="text-muted text-lg">No portfolios match your filters</p>
      <app-button
        variant="outline"
        size="md"
        (click)="resetFilters()"
        class="mt-4"
      >
        Clear Filters
      </app-button>
    </div>
  </div>

  <!-- Compare Modal -->
  <app-modal
    [isOpen]="showCompareModal()"
    title="Compare Portfolios"
    (closeEvent)="closeCompareModal()"
  >
    <div class="overflow-x-auto">
      <table class="w-full text-sm">
        <thead class="border-b border-ink/10">
          <tr>
            <th class="text-left py-3 text-ink font-semibold">Feature</th>
            <ng-container *ngFor="let portfolio of selectedForCompare()">
              <th class="text-center py-3 text-ink font-semibold px-3">{{ portfolio.name }}</th>
            </ng-container>
          </tr>
        </thead>
        <tbody>
          <tr class="border-b border-ink/5">
            <td class="py-3 text-muted">Risk Level</td>
            <ng-container *ngFor="let portfolio of selectedForCompare()">
              <td class="text-center py-3 px-3">
                <app-badge [variant]="portfolio.riskLevel === 'conservative' ? 'success' : portfolio.riskLevel === 'balanced' ? 'primary' : 'danger'">
                  {{ portfolio.riskLevel | titlecase }}
                </app-badge>
              </td>
            </ng-container>
          </tr>
          <tr class="border-b border-ink/5">
            <td class="py-3 text-muted">Annual Fee</td>
            <ng-container *ngFor="let portfolio of selectedForCompare()">
              <td class="text-center py-3 px-3 font-semibold text-ink">{{ portfolio.fee }}%</td>
            </ng-container>
          </tr>
          <tr class="border-b border-ink/5">
            <td class="py-3 text-muted">YTD Return</td>
            <ng-container *ngFor="let portfolio of selectedForCompare()">
              <td class="text-center py-3 px-3 font-semibold text-accent">{{ portfolio.ytdReturn }}%</td>
            </ng-container>
          </tr>
          <tr class="border-b border-ink/5">
            <td class="py-3 text-muted">1-Year Return</td>
            <ng-container *ngFor="let portfolio of selectedForCompare()">
              <td class="text-center py-3 px-3 font-semibold text-accent">{{ portfolio.oneYearReturn }}%</td>
            </ng-container>
          </tr>
          <tr class="border-b border-ink/5">
            <td class="py-3 text-muted">Holdings Count</td>
            <ng-container *ngFor="let portfolio of selectedForCompare()">
              <td class="text-center py-3 px-3 font-semibold text-ink">{{ portfolio.holdings.length }}</td>
            </ng-container>
          </tr>
          <tr>
            <td class="py-3 text-muted">Minimum Investment</td>
            <ng-container *ngFor="let portfolio of selectedForCompare()">
              <td class="text-center py-3 px-3 font-semibold text-ink">\${{ portfolio.minInvestment }}</td>
            </ng-container>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="mt-6 flex gap-3">
      <app-button variant="primary" size="md" [fullWidth]="true">Invest Now</app-button>
      <app-button variant="outline" size="md" [fullWidth]="true" (click)="closeCompareModal()">Close</app-button>
    </div>
  </app-modal>
</main>
  `,
})
export class PortfoliosPage {
  portfolios = MOCK_PORTFOLIOS;

  selectedRisk = signal('');
  selectedFeeRange = signal('');
  sortBy = signal('name');
  selectedForCompare = signal<Portfolio[]>([]);
  showCompareModal = signal(false);

  filteredPortfolios = computed(() => {
    let filtered = this.portfolios;

    if (this.selectedRisk()) {
      filtered = filtered.filter(p => p.riskLevel === this.selectedRisk());
    }

    if (this.selectedFeeRange()) {
      filtered = filtered.filter(p => {
        if (this.selectedFeeRange() === 'low') return p.fee < 0.30;
        if (this.selectedFeeRange() === 'medium') return p.fee >= 0.30 && p.fee <= 0.50;
        if (this.selectedFeeRange() === 'high') return p.fee > 0.50;
        return true;
      });
    }

    return this.sortPortfolios(filtered);
  });

  sortPortfolios(portfolios: Portfolio[]): Portfolio[] {
    const sorted = [...portfolios];
    const sort = this.sortBy();

    if (sort === 'name') sorted.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === 'risk') sorted.sort((a, b) => {
      const riskOrder = { conservative: 0, balanced: 1, growth: 2 };
      return riskOrder[a.riskLevel] - riskOrder[b.riskLevel];
    });
    if (sort === 'fee') sorted.sort((a, b) => a.fee - b.fee);
    if (sort === 'return') sorted.sort((a, b) => b.ytdReturn - a.ytdReturn);

    return sorted;
  }

  updateFilters() {}

  resetFilters() {
    this.selectedRisk.set('');
    this.selectedFeeRange.set('');
    this.sortBy.set('name');
  }

  toggleCompare(portfolio: Portfolio) {
    const selected = this.selectedForCompare();
    const index = selected.findIndex(p => p.id === portfolio.id);

    if (index > -1) {
      this.selectedForCompare.set(selected.filter(p => p.id !== portfolio.id));
    } else if (selected.length < 3) {
      this.selectedForCompare.set([...selected, portfolio]);
    }
  }

  isSelected(portfolioId: string): boolean {
    return this.selectedForCompare().some(p => p.id === portfolioId);
  }

  openCompareModal() {
    this.showCompareModal.set(true);
  }

  closeCompareModal() {
    this.showCompareModal.set(false);
  }
}
