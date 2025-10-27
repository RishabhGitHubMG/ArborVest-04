import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ButtonComponent } from '../components/button';
import { CardComponent } from '../components/card';
import { SparklineChartComponent } from '../components/sparkline-chart';
import { MOCK_PORTFOLIOS } from '../models/portfolio.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonComponent, CardComponent, SparklineChartComponent],
  template: `
<main class="min-h-screen">
  <div class="container mx-auto px-4 py-12">
    <!-- Hero Section -->
    <section class="lg:flex lg:items-center lg:justify-between gap-12 mb-16">
      <div class="lg:w-1/2">
        <h1 class="text-h1 text-ink mb-4">Invest small. Grow steady.</h1>
        <p class="text-lg text-muted mb-6">Micro-investing platforms make it easy to start investing with small amounts. Automate your investments, build wealth consistently, and take control of your financial future.</p>

        <div class="flex flex-col sm:flex-row gap-4 mb-8">
          <app-button variant="primary" size="lg">Get started</app-button>
          <app-button variant="outline" size="lg">How it works</app-button>
        </div>

        <div class="text-sm text-muted">
          <p>⭐ 4.8/5 rating from 50,000+ users | 💰 $500M+ invested through ArborVest</p>
        </div>
      </div>

      <div class="lg:w-1/2 mt-8 lg:mt-0">
        <app-card size="large">
          <div class="mb-4">
            <p class="text-muted text-sm">Demo Balance</p>
            <p class="text-4xl font-bold text-ink mt-2">\$0.00</p>
            <p class="text-xs text-muted mt-2">Demo mode — simulated funds</p>
          </div>

          <div class="mb-4 h-40 bg-gradient-to-br from-primary/10 to-accent/10 rounded-[var(--r-md)] flex items-center justify-center">
            <div class="text-center">
              <svg class="w-12 h-12 text-muted mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7H5v12h12V9m-6 4h.01M5 20h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v11a2 2 0 002 2z" />
              </svg>
              <p class="text-muted text-sm">Portfolio allocation preview</p>
            </div>
          </div>

          <div class="flex gap-3">
            <app-button variant="primary" size="md" [fullWidth]="true">Browse portfolios</app-button>
            <app-button variant="outline" size="md" [fullWidth]="true">Learn investing</app-button>
          </div>
        </app-card>
      </div>
    </section>

    <!-- Feature Strip -->
    <section class="mb-16">
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <app-card>
          <div class="text-center">
            <div class="text-4xl mb-3">🤖</div>
            <h3 class="font-semibold text-ink mb-2">Automatic Investing</h3>
            <p class="text-sm text-muted">Set up recurring deposits so every small amount is invested automatically into your chosen portfolios.</p>
          </div>
        </app-card>

        <app-card>
          <div class="text-center">
            <div class="text-4xl mb-3">🎯</div>
            <h3 class="font-semibold text-ink mb-2">Themed Portfolios</h3>
            <p class="text-sm text-muted">Invest in curated themes like Green Energy or Global Tech, each balanced across multiple assets.</p>
          </div>
        </app-card>

        <app-card>
          <div class="text-center">
            <div class="text-4xl mb-3">📈</div>
            <h3 class="font-semibold text-ink mb-2">Fractional Shares</h3>
            <p class="text-sm text-muted">Own fractional shares of high-value assets so your full contribution is invested, no matter how small.</p>
          </div>
        </app-card>
      </div>
    </section>

    <!-- How It Works Preview -->
    <section class="mb-16">
      <h2 class="text-h2 text-ink mb-8">How It Works</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="text-center">
          <div class="w-12 h-12 rounded-full bg-primary/20 text-primary text-xl font-bold flex items-center justify-center mx-auto mb-4">1</div>
          <h3 class="font-semibold text-ink mb-2">Sign up</h3>
          <p class="text-sm text-muted">Create your account in minutes</p>
        </div>
        <div class="text-center">
          <div class="w-12 h-12 rounded-full bg-primary/20 text-primary text-xl font-bold flex items-center justify-center mx-auto mb-4">2</div>
          <h3 class="font-semibold text-ink mb-2">Fund wallet</h3>
          <p class="text-sm text-muted">Add funds or set up automatic deposits</p>
        </div>
        <div class="text-center">
          <div class="w-12 h-12 rounded-full bg-primary/20 text-primary text-xl font-bold flex items-center justify-center mx-auto mb-4">3</div>
          <h3 class="font-semibold text-ink mb-2">Choose portfolio</h3>
          <p class="text-sm text-muted">Pick from 30+ curated portfolios</p>
        </div>
        <div class="text-center">
          <div class="w-12 h-12 rounded-full bg-primary/20 text-primary text-xl font-bold flex items-center justify-center mx-auto mb-4">4</div>
          <h3 class="font-semibold text-ink mb-2">Start investing</h3>
          <p class="text-sm text-muted">Invest immediately or set recurring</p>
        </div>
      </div>
    </section>

    <!-- Featured Portfolios -->
    <section class="mb-16">
      <h2 class="text-h2 text-ink mb-2">Featured Portfolios</h2>
      <p class="text-muted mb-8">Hand-picked portfolios built for beginners, with clear risk labels and transparent fees.</p>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <ng-container *ngFor="let portfolio of featuredPortfolios">
          <app-card size="large">
            <h3 class="font-semibold text-ink mb-2">{{ portfolio.name }}</h3>
            <p class="text-sm text-muted mb-4">{{ portfolio.description }}</p>

            <div class="space-y-2 mb-4">
              <div class="flex items-center justify-between text-sm">
                <span class="text-muted">Risk Level:</span>
                <span class="font-semibold text-ink capitalize">{{ portfolio.riskLevel }}</span>
              </div>
              <div class="flex items-center justify-between text-sm">
                <span class="text-muted">Annual Fee:</span>
                <span class="font-semibold text-ink">{{ portfolio.fee }}%</span>
              </div>
            </div>

            <a [routerLink]="['/portfolios', portfolio.slug]" class="text-primary font-semibold hover:underline text-sm">View details →</a>
          </app-card>
        </ng-container>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="mb-16">
      <h2 class="text-h2 text-ink mb-8">What Our Users Say</h2>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <app-card>
          <div class="flex items-center mb-3">
            <div class="flex gap-1">
              <span *ngFor="let i of [1,2,3,4,5]" class="text-yellow-400">★</span>
            </div>
          </div>
          <p class="text-sm text-ink mb-4 italic">"Finally, I can start investing with small amounts. ArborVest makes it so easy and the fees are transparent."</p>
          <div class="flex items-center gap-2">
            <div class="w-8 h-8 rounded-full bg-primary/20"></div>
            <div>
              <p class="font-semibold text-sm text-ink">Sarah M.</p>
              <p class="text-xs text-muted">New investor</p>
            </div>
          </div>
        </app-card>

        <app-card>
          <div class="flex items-center mb-3">
            <div class="flex gap-1">
              <span *ngFor="let i of [1,2,3,4,5]" class="text-yellow-400">★</span>
            </div>
          </div>
          <p class="text-sm text-ink mb-4 italic">"The automatic investing feature helps me stay consistent. No more excuses for not investing."</p>
          <div class="flex items-center gap-2">
            <div class="w-8 h-8 rounded-full bg-accent/20"></div>
            <div>
              <p class="font-semibold text-sm text-ink">Michael P.</p>
              <p class="text-xs text-muted">Active investor</p>
            </div>
          </div>
        </app-card>

        <app-card>
          <div class="flex items-center mb-3">
            <div class="flex gap-1">
              <span *ngFor="let i of [1,2,3,4,5]" class="text-yellow-400">★</span>
            </div>
          </div>
          <p class="text-sm text-ink mb-4 italic">"I love the themed portfolios. Green Energy aligns with my values and my returns have been solid."</p>
          <div class="flex items-center gap-2">
            <div class="w-8 h-8 rounded-full bg-success/20"></div>
            <div>
              <p class="font-semibold text-sm text-ink">Emma T.</p>
              <p class="text-xs text-muted">Socially conscious investor</p>
            </div>
          </div>
        </app-card>
      </div>
    </section>

    <!-- CTA Banner -->
    <section class="bg-gradient-to-r from-primary/10 to-accent/10 rounded-[var(--r-lg)] p-8 text-center mb-12">
      <h2 class="text-2xl font-bold text-ink mb-4">Ready to start investing?</h2>
      <p class="text-muted mb-6">Create an account in under 3 minutes and start growing your wealth today.</p>
      <app-button variant="primary" size="lg">Get Started Now</app-button>
    </section>
  </div>
</main>
  `,
})
export class HomePage {
  featuredPortfolios = MOCK_PORTFOLIOS.slice(0, 3);
}
