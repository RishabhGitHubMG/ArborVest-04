import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ButtonComponent } from '../components/button';
import { CardComponent } from '../components/card';
import { BadgeComponent } from '../components/badge';

@Component({
  selector: 'app-learn',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonComponent, CardComponent, BadgeComponent],
  template: `
<main class="min-h-screen">
  <div class="container mx-auto px-4 py-12">
    <!-- Header -->
    <div class="text-center mb-12">
      <h1 class="text-h1 text-ink mb-4">Learn Center</h1>
      <p class="text-lg text-muted max-w-2xl mx-auto">Free educational resources to help you make informed investment decisions.</p>
    </div>

    <!-- Categories -->
    <section class="mb-16">
      <h2 class="text-h2 text-ink mb-6">Explore by Category</h2>
      <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        <button class="p-3 bg-primary/10 text-primary rounded-[var(--r-md)] hover:bg-primary/20 transition text-sm font-semibold">
          Getting Started
        </button>
        <button class="p-3 bg-surface border border-ink/20 text-muted rounded-[var(--r-md)] hover:bg-bg transition text-sm font-semibold">
          Investing Basics
        </button>
        <button class="p-3 bg-surface border border-ink/20 text-muted rounded-[var(--r-md)] hover:bg-bg transition text-sm font-semibold">
          Portfolios
        </button>
        <button class="p-3 bg-surface border border-ink/20 text-muted rounded-[var(--r-md)] hover:bg-bg transition text-sm font-semibold">
          Risk Management
        </button>
      </div>
    </section>

    <!-- Featured Lessons -->
    <section class="mb-16">
      <h2 class="text-h2 text-ink mb-6">Featured Lessons</h2>
      <div class="grid md:grid-cols-2 gap-6">
        <!-- Lesson 1 -->
        <app-card size="large">
          <div class="flex items-start justify-between mb-4">
            <h3 class="font-semibold text-ink text-lg">What is Micro-Investing?</h3>
            <app-badge variant="primary">Beginner</app-badge>
          </div>
          <p class="text-muted text-sm mb-4">Learn the fundamentals of micro-investing and why it's becoming so popular with new investors.</p>
          <div class="flex items-center justify-between text-xs text-muted mb-4">
            <span>📖 5 min read</span>
            <span>⭐ 4.9/5</span>
          </div>
          <a href="#" class="text-primary font-semibold hover:underline">Start lesson →</a>
        </app-card>

        <!-- Lesson 2 -->
        <app-card size="large">
          <div class="flex items-start justify-between mb-4">
            <h3 class="font-semibold text-ink text-lg">Diversification Strategies</h3>
            <app-badge variant="primary">Intermediate</app-badge>
          </div>
          <p class="text-muted text-sm mb-4">Understand why diversification matters and how to build a balanced portfolio.</p>
          <div class="flex items-center justify-between text-xs text-muted mb-4">
            <span>📖 8 min read</span>
            <span>⭐ 4.7/5</span>
          </div>
          <a href="#" class="text-primary font-semibold hover:underline">Start lesson →</a>
        </app-card>

        <!-- Lesson 3 -->
        <app-card size="large">
          <div class="flex items-start justify-between mb-4">
            <h3 class="font-semibold text-ink text-lg">Understanding Asset Allocation</h3>
            <app-badge variant="primary">Intermediate</app-badge>
          </div>
          <p class="text-muted text-sm mb-4">Learn how to allocate your investments across different asset classes for optimal returns.</p>
          <div class="flex items-center justify-between text-xs text-muted mb-4">
            <span>📖 10 min read</span>
            <span>⭐ 4.8/5</span>
          </div>
          <a href="#" class="text-primary font-semibold hover:underline">Start lesson →</a>
        </app-card>

        <!-- Lesson 4 -->
        <app-card size="large">
          <div class="flex items-start justify-between mb-4">
            <h3 class="font-semibold text-ink text-lg">Tax-Efficient Investing</h3>
            <app-badge variant="primary">Advanced</app-badge>
          </div>
          <p class="text-muted text-sm mb-4">Strategies to minimize taxes on your investment gains and maximize returns.</p>
          <div class="flex items-center justify-between text-xs text-muted mb-4">
            <span>📖 12 min read</span>
            <span>⭐ 4.6/5</span>
          </div>
          <a href="#" class="text-primary font-semibold hover:underline">Start lesson →</a>
        </app-card>
      </div>
    </section>

    <!-- Courses -->
    <section class="mb-16">
      <h2 class="text-h2 text-ink mb-6">Courses</h2>
      <div class="grid md:grid-cols-2 gap-6">
        <app-card size="large">
          <h3 class="font-semibold text-ink mb-2">Investing 101</h3>
          <p class="text-sm text-muted mb-4">A comprehensive guide to investment fundamentals. Perfect for complete beginners.</p>
          <div class="flex items-center justify-between mb-4">
            <span class="text-xs text-muted">5 lessons • 45 min</span>
            <span class="text-xs text-muted">25% complete</span>
          </div>
          <div class="w-full h-2 bg-bg rounded-full overflow-hidden mb-4">
            <div class="h-full w-1/4 bg-primary rounded-full"></div>
          </div>
          <app-button variant="primary" size="sm" [fullWidth]="true">Continue Course</app-button>
        </app-card>

        <app-card size="large">
          <h3 class="font-semibold text-ink mb-2">Building Wealth</h3>
          <p class="text-sm text-muted mb-4">Long-term strategies for building sustainable wealth through investing.</p>
          <div class="flex items-center justify-between mb-4">
            <span class="text-xs text-muted">8 lessons • 90 min</span>
            <span class="text-xs text-muted">0% complete</span>
          </div>
          <div class="w-full h-2 bg-bg rounded-full overflow-hidden mb-4">
            <div class="h-full w-0 bg-primary rounded-full"></div>
          </div>
          <app-button variant="outline" size="sm" [fullWidth]="true">Start Course</app-button>
        </app-card>
      </div>
    </section>

    <!-- Stats -->
    <section class="bg-gradient-to-r from-primary/5 to-accent/5 rounded-[var(--r-lg)] p-8">
      <h2 class="text-h2 text-ink mb-6">Your Learning Progress</h2>
      <div class="grid sm:grid-cols-3 gap-6">
        <div>
          <p class="text-muted text-sm mb-1">Lessons Completed</p>
          <p class="text-3xl font-bold text-ink">12</p>
        </div>
        <div>
          <p class="text-muted text-sm mb-1">Topics Mastered</p>
          <p class="text-3xl font-bold text-primary">5</p>
        </div>
        <div>
          <p class="text-muted text-sm mb-1">Hours Learned</p>
          <p class="text-3xl font-bold text-accent">8.5</p>
        </div>
      </div>
    </section>
  </div>
</main>
  `,
})
export class LearnPage {}
