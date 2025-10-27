import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonComponent } from '../components/button';
import { FormFieldComponent } from '../components/form-field';
import { CardComponent } from '../components/card';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonComponent, FormFieldComponent, CardComponent],
  template: `
<main class="min-h-screen">
  <div class="container mx-auto px-4 py-12">
    <!-- Header -->
    <div class="text-center mb-12">
      <h1 class="text-h1 text-ink mb-4">Contact Us</h1>
      <p class="text-lg text-muted max-w-2xl mx-auto">Have questions? We're here to help. Get in touch with our team.</p>
    </div>

    <div class="grid lg:grid-cols-2 gap-12">
      <!-- Contact Form -->
      <div>
        <h2 class="text-h3 text-ink mb-6">Send us a Message</h2>
        <form class="space-y-4">
          <app-form-field
            label="Your Name"
            placeholder="John Doe"
            [required]="true"
          />

          <app-form-field
            label="Email Address"
            type="email"
            placeholder="your@email.com"
            [required]="true"
          />

          <app-form-field
            label="Subject"
            placeholder="How can we help?"
            [required]="true"
          />

          <div>
            <label class="block text-sm font-semibold text-ink mb-2">Message</label>
            <textarea
              class="input-field w-full h-32 resize-none"
              placeholder="Tell us more..."
              required
            ></textarea>
          </div>

          <div class="flex items-start gap-2">
            <input
              type="checkbox"
              id="privacy"
              class="w-4 h-4 cursor-pointer mt-1"
              required
            />
            <label for="privacy" class="text-sm text-muted cursor-pointer">
              I agree to the privacy policy and terms of service
            </label>
          </div>

          <app-button variant="primary" size="md" [fullWidth]="true">Send Message</app-button>
        </form>
      </div>

      <!-- Contact Info -->
      <div>
        <h2 class="text-h3 text-ink mb-6">Get in Touch</h2>

        <app-card size="large" class="mb-4">
          <h3 class="font-semibold text-ink mb-2">📧 Email</h3>
          <p class="text-muted text-sm mb-2">support&#64;arborvest.com</p>
          <p class="text-xs text-muted">We typically respond within 24 hours</p>
        </app-card>

        <app-card size="large" class="mb-4">
          <h3 class="font-semibold text-ink mb-2">📞 Phone</h3>
          <p class="text-muted text-sm mb-2">1-800-ARBOR-VEST</p>
          <p class="text-xs text-muted">Monday - Friday, 9am - 6pm EST</p>
        </app-card>

        <app-card size="large" class="mb-4">
          <h3 class="font-semibold text-ink mb-2">📍 Office</h3>
          <p class="text-muted text-sm mb-2">123 Financial Street<br>San Francisco, CA 94105</p>
          <p class="text-xs text-muted">Mon-Fri, 9am - 5pm PT</p>
        </app-card>

        <app-card size="large">
          <h3 class="font-semibold text-ink mb-2">🎯 Response Time</h3>
          <ul class="space-y-2 text-sm text-muted">
            <li>General inquiries: 24 hours</li>
            <li>Account issues: 12 hours</li>
            <li>Urgent support: 2 hours</li>
          </ul>
        </app-card>
      </div>
    </div>
  </div>
</main>
  `,
})
export class ContactPage {}
