import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ButtonComponent } from './button';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonComponent],
  template: `
<header class="sticky top-0 z-40 bg-surface/80 backdrop-blur border-b border-ink/10">
  <div class="container mx-auto px-4 py-4 flex items-center justify-between h-18">
    <!-- Logo -->
    <a routerLink="/" class="flex items-center gap-2 hover:opacity-80 transition">
      <div class="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold text-lg">A</div>
      <span class="hidden sm:inline font-serif text-lg font-bold text-ink">ArborVest</span>
    </a>

    <!-- Desktop Navigation -->
    <nav class="hidden md:flex items-center gap-8 absolute left-1/2 transform -translate-x-1/2">
      <a routerLink="/" class="text-ink hover:text-primary transition text-sm">Home</a>
      <a routerLink="/how-it-works" class="text-ink hover:text-primary transition text-sm">How it works</a>
      <a routerLink="/portfolios" class="text-ink hover:text-primary transition text-sm">Portfolios</a>
      <a routerLink="/learn" class="text-ink hover:text-primary transition text-sm">Learn</a>
      <a routerLink="/pricing" class="text-ink hover:text-primary transition text-sm">Pricing</a>
    </nav>

    <!-- Desktop Auth Buttons -->
    <div class="hidden md:flex items-center gap-3">
      <a routerLink="/auth" class="text-ink hover:text-primary transition text-sm">Log in</a>
      <app-button variant="primary" size="md">Get started</app-button>
    </div>

    <!-- Mobile Menu Button -->
    <button
      class="md:hidden flex flex-col gap-1.5 p-2"
      (click)="toggleMenu()"
      aria-label="Toggle menu"
      [attr.aria-expanded]="mobileMenuOpen()"
    >
      <span class="w-6 h-0.5 bg-ink transition" [class.rotate-45]="mobileMenuOpen()" [class.translate-y-2]="mobileMenuOpen()"></span>
      <span class="w-6 h-0.5 bg-ink transition" [class.opacity-0]="mobileMenuOpen()"></span>
      <span class="w-6 h-0.5 bg-ink transition" [class.-rotate-45]="mobileMenuOpen()" [class.-translate-y-2]="mobileMenuOpen()"></span>
    </button>
  </div>

  <!-- Mobile Navigation -->
  <div
    *ngIf="mobileMenuOpen()"
    class="md:hidden border-t border-ink/10 bg-surface animate-in fade-in duration-200"
  >
    <nav class="container mx-auto px-4 py-4 flex flex-col gap-4">
      <a routerLink="/" (click)="closeMenu()" class="text-ink hover:text-primary transition py-2">Home</a>
      <a routerLink="/how-it-works" (click)="closeMenu()" class="text-ink hover:text-primary transition py-2">How it works</a>
      <a routerLink="/portfolios" (click)="closeMenu()" class="text-ink hover:text-primary transition py-2">Portfolios</a>
      <a routerLink="/learn" (click)="closeMenu()" class="text-ink hover:text-primary transition py-2">Learn</a>
      <a routerLink="/pricing" (click)="closeMenu()" class="text-ink hover:text-primary transition py-2">Pricing</a>
      <hr class="border-ink/10 my-2" />
      <a routerLink="/auth" (click)="closeMenu()" class="text-ink hover:text-primary transition py-2">Log in</a>
      <app-button variant="primary" size="md" [fullWidth]="true" (click)="closeMenu()">Get started</app-button>
    </nav>
  </div>
</header>
  `,
})
export class HeaderComponent {
  mobileMenuOpen = signal(false);

  toggleMenu() {
    this.mobileMenuOpen.update(value => !value);
  }

  closeMenu() {
    this.mobileMenuOpen.set(false);
  }
}
