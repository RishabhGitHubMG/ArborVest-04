import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
<footer class="border-t border-ink/10 bg-surface mt-16">
  <div class="container mx-auto px-4 py-12">
    <!-- Main Footer Content -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
      <!-- Product Column -->
      <div>
        <h4 class="font-semibold text-ink mb-4">Product</h4>
        <ul class="space-y-2 text-sm">
          <li><a routerLink="/portfolios" class="text-muted hover:text-primary transition">Portfolios</a></li>
          <li><a routerLink="/pricing" class="text-muted hover:text-primary transition">Pricing & Fees</a></li>
          <li><a routerLink="/learn" class="text-muted hover:text-primary transition">Learn Center</a></li>
          <li><a routerLink="/how-it-works" class="text-muted hover:text-primary transition">How It Works</a></li>
        </ul>
      </div>

      <!-- Learn Column -->
      <div>
        <h4 class="font-semibold text-ink mb-4">Learn</h4>
        <ul class="space-y-2 text-sm">
          <li><a routerLink="/blog" class="text-muted hover:text-primary transition">Blog</a></li>
          <li><a routerLink="/faq" class="text-muted hover:text-primary transition">FAQ</a></li>
          <li><a routerLink="/support" class="text-muted hover:text-primary transition">Help Center</a></li>
          <li><a href="#" class="text-muted hover:text-primary transition">Webinars</a></li>
        </ul>
      </div>

      <!-- Company Column -->
      <div>
        <h4 class="font-semibold text-ink mb-4">Company</h4>
        <ul class="space-y-2 text-sm">
          <li><a routerLink="/about" class="text-muted hover:text-primary transition">About</a></li>
          <li><a routerLink="/careers" class="text-muted hover:text-primary transition">Careers</a></li>
          <li><a routerLink="/press" class="text-muted hover:text-primary transition">Press</a></li>
          <li><a routerLink="/contact" class="text-muted hover:text-primary transition">Contact</a></li>
        </ul>
      </div>

      <!-- Legal Column -->
      <div>
        <h4 class="font-semibold text-ink mb-4">Legal</h4>
        <ul class="space-y-2 text-sm">
          <li><a routerLink="/terms" class="text-muted hover:text-primary transition">Terms of Service</a></li>
          <li><a routerLink="/privacy" class="text-muted hover:text-primary transition">Privacy Policy</a></li>
          <li><a href="#" class="text-muted hover:text-primary transition">Cookie Policy</a></li>
          <li><a href="#" class="text-muted hover:text-primary transition">Accessibility</a></li>
        </ul>
      </div>
    </div>

    <!-- Footer Bottom -->
    <div class="border-t border-ink/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
      <div>
        <p>&copy; {{ currentYear }} ArborVest. All rights reserved.</p>
      </div>
      <div class="flex items-center gap-4">
        <a href="mailto:support&#64;arborvest.com" class="hover:text-primary transition">support&#64;arborvest.com</a>
        <div class="flex gap-3">
          <a href="#" aria-label="Twitter" class="hover:text-primary transition">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.25 7-7 7-7" /></svg>
          </a>
          <a href="#" aria-label="LinkedIn" class="hover:text-primary transition">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></svg>
          </a>
          <a href="#" aria-label="Facebook" class="hover:text-primary transition">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a6 6 0 00-6 6v9h-2v4h2v1h4v-1h3v-4h-3V8a2 2 0 012-2h3V2z" /></svg>
          </a>
        </div>
      </div>
    </div>
  </div>
</footer>
  `,
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}
