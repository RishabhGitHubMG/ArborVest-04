import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../components/button';
import { CardComponent } from '../components/card';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, ButtonComponent, CardComponent],
  template: `
<main class="min-h-screen">
  <div class="container mx-auto px-4 py-12">
    <!-- Hero -->
    <div class="text-center mb-16">
      <h1 class="text-h1 text-ink mb-4">About ArborVest</h1>
      <p class="text-xl text-muted max-w-2xl mx-auto">We believe everyone deserves access to investment opportunities, regardless of how much money they have to invest.</p>
    </div>

    <!-- Mission -->
    <section class="mb-16">
      <div class="grid lg:grid-cols-2 gap-8 items-center">
        <div>
          <h2 class="text-h2 text-ink mb-4">Our Mission</h2>
          <p class="text-muted mb-4">ArborVest was founded in 2020 with a simple mission: democratize investing and make it accessible to everyone. We remove barriers to entry and empower people to build wealth through consistent, automated investing.</p>
          <p class="text-muted">Our name, ArborVest, reflects our vision of helping wealth grow like a tree—steadily, naturally, and over time.</p>
        </div>
        <div class="bg-gradient-to-br from-primary/10 to-accent/10 rounded-[var(--r-lg)] h-64 flex items-center justify-center text-muted">
          Mission Illustration
        </div>
      </div>
    </section>

    <!-- Values -->
    <section class="mb-16">
      <h2 class="text-h2 text-ink mb-8">Our Values</h2>
      <div class="grid md:grid-cols-3 gap-6">
        <app-card size="large">
          <div class="text-4xl mb-3">🎯</div>
          <h3 class="font-semibold text-ink mb-2">Accessibility</h3>
          <p class="text-sm text-muted">Investing should be accessible to everyone, regardless of wealth. We keep our minimums low and our platform simple.</p>
        </app-card>

        <app-card size="large">
          <div class="text-4xl mb-3">💎</div>
          <h3 class="font-semibold text-ink mb-2">Transparency</h3>
          <p class="text-sm text-muted">No hidden fees, no surprises. We clearly show what you're paying and why. You're always in control.</p>
        </app-card>

        <app-card size="large">
          <div class="text-4xl mb-3">🛡️</div>
          <h3 class="font-semibold text-ink mb-2">Security</h3>
          <p class="text-sm text-muted">Your money is protected. We partner with industry-leading custodians and use enterprise-grade security.</p>
        </app-card>

        <app-card size="large">
          <div class="text-4xl mb-3">🌱</div>
          <h3 class="font-semibold text-ink mb-2">Sustainability</h3>
          <p class="text-sm text-muted">We offer portfolios focused on sustainable and socially responsible investing for a better future.</p>
        </app-card>

        <app-card size="large">
          <div class="text-4xl mb-3">📚</div>
          <h3 class="font-semibold text-ink mb-2">Education</h3>
          <p class="text-sm text-muted">We believe informed investors make better decisions. We provide free resources and learning content.</p>
        </app-card>

        <app-card size="large">
          <div class="text-4xl mb-3">🤝</div>
          <h3 class="font-semibold text-ink mb-2">Community</h3>
          <p class="text-sm text-muted">Our success is tied to our community's success. We listen, learn, and continuously improve.</p>
        </app-card>
      </div>
    </section>

    <!-- Team -->
    <section class="mb-16">
      <h2 class="text-h2 text-ink mb-8">Our Team</h2>
      <p class="text-muted mb-8">ArborVest is built by a diverse team of finance professionals, engineers, and designers united by a common goal: making investing simple and accessible.</p>

      <div class="grid md:grid-cols-3 gap-6">
        <app-card size="large">
          <div class="w-16 h-16 rounded-full bg-primary/20 mx-auto mb-4"></div>
          <h3 class="font-semibold text-ink text-center mb-1">Sarah Johnson</h3>
          <p class="text-sm text-muted text-center">CEO & Co-founder</p>
          <p class="text-xs text-muted mt-3 text-center">Former portfolio manager with 15 years of experience in fintech and wealth management.</p>
        </app-card>

        <app-card size="large">
          <div class="w-16 h-16 rounded-full bg-accent/20 mx-auto mb-4"></div>
          <h3 class="font-semibold text-ink text-center mb-1">Michael Chen</h3>
          <p class="text-sm text-muted text-center">CTO & Co-founder</p>
          <p class="text-xs text-muted mt-3 text-center">Full-stack engineer with experience scaling fintech platforms to millions of users.</p>
        </app-card>

        <app-card size="large">
          <div class="w-16 h-16 rounded-full bg-success/20 mx-auto mb-4"></div>
          <h3 class="font-semibold text-ink text-center mb-1">Emma Rodriguez</h3>
          <p class="text-sm text-muted text-center">Head of Product</p>
          <p class="text-xs text-muted mt-3 text-center">Product strategist focused on user-centered design and financial inclusivity.</p>
        </app-card>
      </div>
    </section>

    <!-- Stats -->
    <section class="bg-gradient-to-r from-primary/5 to-accent/5 rounded-[var(--r-lg)] p-8 mb-16">
      <h2 class="text-h2 text-ink mb-8 text-center">By the Numbers</h2>
      <div class="grid grid-cols-1 sm:grid-cols-4 gap-6">
        <div class="text-center">
          <p class="text-4xl font-bold text-primary mb-2">50K+</p>
          <p class="text-muted">Active Investors</p>
        </div>
        <div class="text-center">
          <p class="text-4xl font-bold text-primary mb-2">\$500M+</p>
          <p class="text-muted">Assets Under Management</p>
        </div>
        <div class="text-center">
          <p class="text-4xl font-bold text-primary mb-2">30+</p>
          <p class="text-muted">Curated Portfolios</p>
        </div>
        <div class="text-center">
          <p class="text-4xl font-bold text-primary mb-2">4.8/5</p>
          <p class="text-muted">Average Rating</p>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <div class="text-center">
      <h2 class="text-2xl font-bold text-ink mb-4">Join Our Community</h2>
      <p class="text-muted mb-6">Start your investing journey today with ArborVest</p>
      <app-button variant="primary" size="lg">Get Started</app-button>
    </div>
  </div>
</main>
  `,
})
export class AboutPage {}
