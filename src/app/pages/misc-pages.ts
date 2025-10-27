import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../components/button';
import { CardComponent } from '../components/card';
import { FormFieldComponent } from '../components/form-field';

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule, ButtonComponent, CardComponent],
  template: `
<main class="min-h-screen">
  <div class="container mx-auto px-4 py-12">
    <h1 class="text-h1 text-ink mb-4">Frequently Asked Questions</h1>
    <p class="text-lg text-muted mb-12">Find answers to common questions about ArborVest.</p>

    <div class="space-y-6 max-w-3xl">
      <div>
        <h2 class="text-lg font-semibold text-ink mb-2">Is my money safe?</h2>
        <p class="text-muted">Yes. ArborVest works with custodians that hold your assets in protected accounts. Your investments are insured up to \$500,000 by SIPC.</p>
      </div>
      <div class="border-t border-ink/10 pt-6">
        <h2 class="text-lg font-semibold text-ink mb-2">Can I withdraw anytime?</h2>
        <p class="text-muted">Yes. You can sell your shares and withdraw funds anytime during market hours. Withdrawals typically process within 1-3 business days.</p>
      </div>
      <div class="border-t border-ink/10 pt-6">
        <h2 class="text-lg font-semibold text-ink mb-2">What is the minimum investment?</h2>
        <p class="text-muted">You can start with as little as \$1. We support fractional shares, so no amount is too small to invest.</p>
      </div>
      <div class="border-t border-ink/10 pt-6">
        <h2 class="text-lg font-semibold text-ink mb-2">Are there taxes?</h2>
        <p class="text-muted">Capital gains tax applies when you sell shares at a profit. We provide tax reporting documents annually. Consult a tax professional for your specific situation.</p>
      </div>
    </div>
  </div>
</main>
  `,
})
export class FaqPage {}

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule, ButtonComponent],
  template: `
<main class="min-h-screen">
  <div class="container mx-auto px-4 py-12">
    <h1 class="text-h1 text-ink mb-4">Blog</h1>
    <p class="text-lg text-muted mb-12">Investment tips, market insights, and company news.</p>

    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      <article class="bg-surface rounded-[var(--r-lg)] shadow-card overflow-hidden hover:shadow-lg transition">
        <div class="h-40 bg-gradient-to-br from-primary/10 to-accent/10"></div>
        <div class="p-4">
          <p class="text-xs text-muted mb-2">March 15, 2024</p>
          <h2 class="font-semibold text-ink mb-2">Starting Your Investing Journey: A Beginner's Guide</h2>
          <p class="text-sm text-muted mb-3">Learn the fundamentals of investing and how to build wealth consistently.</p>
          <a href="#" class="text-primary font-semibold hover:underline text-sm">Read more →</a>
        </div>
      </article>

      <article class="bg-surface rounded-[var(--r-lg)] shadow-card overflow-hidden hover:shadow-lg transition">
        <div class="h-40 bg-gradient-to-br from-success/10 to-primary/10"></div>
        <div class="p-4">
          <p class="text-xs text-muted mb-2">March 10, 2024</p>
          <h2 class="font-semibold text-ink mb-2">The Power of Micro-Investing: Investing Small for Big Returns</h2>
          <p class="text-sm text-muted mb-3">Why small, consistent investments compound into significant wealth over time.</p>
          <a href="#" class="text-primary font-semibold hover:underline text-sm">Read more →</a>
        </div>
      </article>

      <article class="bg-surface rounded-[var(--r-lg)] shadow-card overflow-hidden hover:shadow-lg transition">
        <div class="h-40 bg-gradient-to-br from-accent/10 to-success/10"></div>
        <div class="p-4">
          <p class="text-xs text-muted mb-2">March 1, 2024</p>
          <h2 class="font-semibold text-ink mb-2">Green Energy: The Future of Sustainable Investing</h2>
          <p class="text-sm text-muted mb-3">Explore how clean energy investments are reshaping the investment landscape.</p>
          <a href="#" class="text-primary font-semibold hover:underline text-sm">Read more →</a>
        </div>
      </article>
    </div>
  </div>
</main>
  `,
})
export class BlogPage {}

@Component({
  selector: 'app-careers',
  standalone: true,
  imports: [CommonModule, ButtonComponent, CardComponent],
  template: `
<main class="min-h-screen">
  <div class="container mx-auto px-4 py-12">
    <h1 class="text-h1 text-ink mb-4">Careers at ArborVest</h1>
    <p class="text-lg text-muted mb-12">Join us in democratizing investing and building wealth for everyone.</p>

    <div class="grid md:grid-cols-2 gap-6 mb-12">
      <app-card size="large">
        <h3 class="font-semibold text-ink mb-2">Senior Full-Stack Engineer</h3>
        <p class="text-sm text-muted mb-4">San Francisco, CA • Full-time</p>
        <p class="text-sm text-ink mb-4">We're hiring experienced engineers to scale our platform and serve millions of investors.</p>
        <app-button variant="primary" size="md" [fullWidth]="true">Apply Now</app-button>
      </app-card>

      <app-card size="large">
        <h3 class="font-semibold text-ink mb-2">Product Manager</h3>
        <p class="text-sm text-muted mb-4">Remote • Full-time</p>
        <p class="text-sm text-ink mb-4">Help us define and build the next generation of investment products.</p>
        <app-button variant="primary" size="md" [fullWidth]="true">Apply Now</app-button>
      </app-card>

      <app-card size="large">
        <h3 class="font-semibold text-ink mb-2">Customer Support Specialist</h3>
        <p class="text-sm text-muted mb-4">Remote • Full-time</p>
        <p class="text-sm text-ink mb-4">Help customers achieve their investment goals through excellent support.</p>
        <app-button variant="primary" size="md" [fullWidth]="true">Apply Now</app-button>
      </app-card>

      <app-card size="large">
        <h3 class="font-semibold text-ink mb-2">Data Analyst</h3>
        <p class="text-sm text-muted mb-4">Austin, TX • Full-time</p>
        <p class="text-sm text-ink mb-4">Use data to drive product decisions and improve our investing platform.</p>
        <app-button variant="primary" size="md" [fullWidth]="true">Apply Now</app-button>
      </app-card>
    </div>
  </div>
</main>
  `,
})
export class CareersPage {}

@Component({
  selector: 'app-terms',
  standalone: true,
  imports: [CommonModule],
  template: `
<main class="min-h-screen">
  <div class="container mx-auto px-4 py-12 max-w-3xl">
    <h1 class="text-h1 text-ink mb-4">Terms of Service</h1>
    <p class="text-muted mb-8">Last updated: March 2024</p>

    <div class="prose prose-invert max-w-none space-y-6 text-ink leading-relaxed">
      <section>
        <h2 class="text-h3 text-ink mb-3">1. Acceptance of Terms</h2>
        <p class="text-muted">By accessing and using ArborVest, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.</p>
      </section>

      <section class="border-t border-ink/10 pt-6">
        <h2 class="text-h3 text-ink mb-3">2. Use License</h2>
        <p class="text-muted">Permission is granted to temporarily download one copy of the materials (information or software) on ArborVest for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:</p>
        <ul class="list-disc list-inside text-muted space-y-2 mt-3">
          <li>Modify or copy the materials</li>
          <li>Use the materials for any commercial purpose or for any public display</li>
          <li>Attempt to decompile or reverse engineer any software contained on ArborVest</li>
          <li>Remove any copyright or other proprietary notations from the materials</li>
          <li>Transfer the materials to another person or 'mirror' the materials on any other server</li>
        </ul>
      </section>

      <section class="border-t border-ink/10 pt-6">
        <h2 class="text-h3 text-ink mb-3">3. Disclaimer</h2>
        <p class="text-muted">The materials on ArborVest are provided on an 'as is' basis. ArborVest makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.</p>
      </section>

      <section class="border-t border-ink/10 pt-6">
        <h2 class="text-h3 text-ink mb-3">4. Investment Risks</h2>
        <p class="text-muted">All investments involve risks. Past performance does not guarantee future results. The value of your investments may go up or down based on market conditions. You should carefully consider your investment objectives before making any investment decisions.</p>
      </section>

      <section class="border-t border-ink/10 pt-6">
        <h2 class="text-h3 text-ink mb-3">5. User Responsibilities</h2>
        <p class="text-muted">You are responsible for maintaining the confidentiality of your account and password and for restricting access to your computer. You agree to accept responsibility for all activities that occur under your account or password.</p>
      </section>
    </div>
  </div>
</main>
  `,
})
export class TermsPage {}

@Component({
  selector: 'app-privacy',
  standalone: true,
  imports: [CommonModule],
  template: `
<main class="min-h-screen">
  <div class="container mx-auto px-4 py-12 max-w-3xl">
    <h1 class="text-h1 text-ink mb-4">Privacy Policy</h1>
    <p class="text-muted mb-8">Last updated: March 2024</p>

    <div class="space-y-6 text-ink leading-relaxed">
      <section>
        <h2 class="text-h3 text-ink mb-3">Introduction</h2>
        <p class="text-muted">ArborVest ("we" or "us" or "our") operates the ArborVest website. This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our service and the choices you have associated with that data.</p>
      </section>

      <section class="border-t border-ink/10 pt-6">
        <h2 class="text-h3 text-ink mb-3">Information Collection and Use</h2>
        <p class="text-muted">We collect different types of information for various purposes to provide and improve our service to you:</p>
        <ul class="list-disc list-inside text-muted space-y-2 mt-3">
          <li><strong>Account Information:</strong> Name, email address, phone number</li>
          <li><strong>Financial Information:</strong> Bank account details, investment history</li>
          <li><strong>Device Information:</strong> IP address, browser type, pages visited</li>
          <li><strong>Usage Information:</strong> How you interact with our platform</li>
        </ul>
      </section>

      <section class="border-t border-ink/10 pt-6">
        <h2 class="text-h3 text-ink mb-3">How We Use Your Information</h2>
        <p class="text-muted">We use the collected data for various purposes:</p>
        <ul class="list-disc list-inside text-muted space-y-2 mt-3">
          <li>To provide and maintain our service</li>
          <li>To notify you about changes to our service</li>
          <li>To allow you to participate in interactive features</li>
          <li>To provide customer support</li>
          <li>To gather analysis so we can improve our service</li>
          <li>To monitor the usage of our service</li>
        </ul>
      </section>

      <section class="border-t border-ink/10 pt-6">
        <h2 class="text-h3 text-ink mb-3">Data Security</h2>
        <p class="text-muted">The security of your data is important to us but remember that no method of transmission over the Internet or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your personal data, we cannot guarantee its absolute security.</p>
      </section>

      <section class="border-t border-ink/10 pt-6">
        <h2 class="text-h3 text-ink mb-3">Contact Us</h2>
        <p class="text-muted">If you have any questions about this Privacy Policy, please contact us at: privacy&#64;arborvest.com</p>
      </section>
    </div>
  </div>
</main>
  `,
})
export class PrivacyPage {}
