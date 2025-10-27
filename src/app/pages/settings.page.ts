import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../components/button';
import { CardComponent } from '../components/card';
import { FormFieldComponent } from '../components/form-field';
import { TabsComponent, TabComponent } from '../components/tabs';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, ButtonComponent, CardComponent, FormFieldComponent, TabsComponent, TabComponent],
  template: `
<main class="min-h-screen">
  <div class="container mx-auto px-4 py-12 max-w-4xl">
    <h1 class="text-h1 text-ink mb-8">Account Settings</h1>

    <app-tabs>
      <app-tab label="Profile">
        <div class="space-y-6 max-w-2xl">
          <app-form-field
            label="First Name"
            [value]="'John'"
            [required]="true"
          />

          <app-form-field
            label="Last Name"
            [value]="'Doe'"
            [required]="true"
          />

          <app-form-field
            label="Email"
            type="email"
            [value]="'john@example.com'"
            [required]="true"
          />

          <app-form-field
            label="Phone"
            type="tel"
            [value]="'(555) 123-4567'"
          />

          <div>
            <label class="block text-sm font-semibold text-ink mb-2">Country/Region</label>
            <select class="input-field w-full">
              <option selected>United States</option>
              <option>Canada</option>
              <option>United Kingdom</option>
            </select>
          </div>

          <app-button variant="primary" size="md">Save Changes</app-button>
        </div>
      </app-tab>

      <app-tab label="Security">
        <div class="space-y-6 max-w-2xl">
          <app-card size="large">
            <h3 class="font-semibold text-ink mb-2">Password</h3>
            <p class="text-sm text-muted mb-4">Change your password regularly to keep your account secure.</p>
            <app-button variant="outline" size="md">Change Password</app-button>
          </app-card>

          <app-card size="large">
            <h3 class="font-semibold text-ink mb-2">Two-Factor Authentication</h3>
            <p class="text-sm text-muted mb-4">Add an extra layer of security to your account.</p>
            <div class="flex items-center justify-between">
              <span class="text-sm text-ink">Status: <span class="font-semibold">Disabled</span></span>
              <app-button variant="primary" size="sm">Enable 2FA</app-button>
            </div>
          </app-card>

          <app-card size="large">
            <h3 class="font-semibold text-ink mb-2">Active Sessions</h3>
            <p class="text-sm text-muted mb-4">Manage devices signed into your account.</p>
            <div class="text-sm text-muted">
              <p>• Chrome on macOS - Last active: 2 hours ago</p>
              <p>• Safari on iPhone - Last active: 30 min ago</p>
            </div>
          </app-card>
        </div>
      </app-tab>

      <app-tab label="Notifications">
        <div class="space-y-4 max-w-2xl">
          <label class="flex items-start gap-3 p-4 bg-surface rounded-[var(--r-md)]">
            <input type="checkbox" checked class="w-4 h-4 mt-1" />
            <div>
              <p class="font-semibold text-ink text-sm">Investment Updates</p>
              <p class="text-xs text-muted">Get notified about portfolio changes and milestones</p>
            </div>
          </label>

          <label class="flex items-start gap-3 p-4 bg-surface rounded-[var(--r-md)]">
            <input type="checkbox" checked class="w-4 h-4 mt-1" />
            <div>
              <p class="font-semibold text-ink text-sm">Recurring Investment Reminders</p>
              <p class="text-xs text-muted">Reminder before each scheduled investment</p>
            </div>
          </label>

          <label class="flex items-start gap-3 p-4 bg-surface rounded-[var(--r-md)]">
            <input type="checkbox" class="w-4 h-4 mt-1" />
            <div>
              <p class="font-semibold text-ink text-sm">Market News Digest</p>
              <p class="text-xs text-muted">Weekly summary of market news and insights</p>
            </div>
          </label>

          <label class="flex items-start gap-3 p-4 bg-surface rounded-[var(--r-md)]">
            <input type="checkbox" checked class="w-4 h-4 mt-1" />
            <div>
              <p class="font-semibold text-ink text-sm">Security Alerts</p>
              <p class="text-xs text-muted">Alerts for account security events</p>
            </div>
          </label>

          <app-button variant="primary" size="md">Save Preferences</app-button>
        </div>
      </app-tab>

      <app-tab label="Billing">
        <div class="space-y-6 max-w-2xl">
          <app-card size="large">
            <h3 class="font-semibold text-ink mb-4">Billing Summary</h3>
            <div class="space-y-2 text-sm mb-4">
              <div class="flex justify-between">
                <span class="text-muted">Subscription Plan</span>
                <span class="font-semibold text-ink">Free</span>
              </div>
              <div class="flex justify-between">
                <span class="text-muted">Next Billing Date</span>
                <span class="font-semibold text-ink">N/A</span>
              </div>
            </div>
          </app-card>

          <div>
            <h3 class="font-semibold text-ink mb-3">Recent Charges</h3>
            <div class="space-y-2">
              <div class="p-3 bg-surface rounded-[var(--r-md)] text-sm">
                <div class="flex justify-between mb-1">
                  <span class="font-semibold text-ink">Portfolio Fee - Green Economy</span>
                  <span class="text-danger">-\$0.42</span>
                </div>
                <p class="text-xs text-muted">March 1, 2024</p>
              </div>
            </div>
          </div>
        </div>
      </app-tab>

      <app-tab label="Danger Zone">
        <div class="space-y-6 max-w-2xl">
          <app-card size="large" class="border-2 border-danger">
            <h3 class="font-semibold text-danger mb-2">Delete Account</h3>
            <p class="text-sm text-muted mb-4">Permanently delete your account and all associated data. This action cannot be undone.</p>
            <app-button variant="danger" size="md">Delete Account</app-button>
          </app-card>
        </div>
      </app-tab>
    </app-tabs>
  </div>
</main>
  `,
})
export class SettingsPage {}
