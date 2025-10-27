import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../components/button';
import { CardComponent } from '../components/card';
import { FormFieldComponent } from '../components/form-field';
import { TabsComponent, TabComponent } from '../components/tabs';

@Component({
  selector: 'app-funding',
  standalone: true,
  imports: [CommonModule, ButtonComponent, CardComponent, FormFieldComponent, TabsComponent, TabComponent],
  template: `
<main class="min-h-screen">
  <div class="container mx-auto px-4 py-12 max-w-2xl">
    <h1 class="text-h1 text-ink mb-2">Manage Your Funds</h1>
    <p class="text-muted mb-8">Deposit or withdraw funds with ease</p>

    <app-tabs>
      <app-tab label="Deposit">
        <div class="space-y-6">
          <div>
            <h2 class="text-lg font-semibold text-ink mb-4">How would you like to add funds?</h2>
            <div class="space-y-3">
              <label class="p-4 border border-ink/20 rounded-[var(--r-md)] cursor-pointer hover:bg-surface transition flex items-center gap-3">
                <input type="radio" name="method" value="bank" class="w-4 h-4" checked />
                <div>
                  <p class="font-semibold text-ink">Bank Transfer</p>
                  <p class="text-sm text-muted">3-5 business days • No fees</p>
                </div>
              </label>

              <label class="p-4 border border-ink/20 rounded-[var(--r-md)] cursor-pointer hover:bg-surface transition flex items-center gap-3">
                <input type="radio" name="method" value="card" class="w-4 h-4" />
                <div>
                  <p class="font-semibold text-ink">Credit/Debit Card</p>
                  <p class="text-sm text-muted">Instant • 1.5% processing fee</p>
                </div>
              </label>
            </div>
          </div>

          <app-form-field
            label="Amount to Deposit"
            type="number"
            placeholder="Enter amount"
            [required]="true"
          />

          <app-card>
            <p class="text-sm text-muted mb-2">Deposit Fee</p>
            <p class="text-2xl font-bold text-ink">\$0.00</p>
            <p class="text-xs text-muted mt-2">Bank transfers are free</p>
          </app-card>

          <div class="flex gap-3">
            <app-button variant="primary" size="md" [fullWidth]="true">Continue</app-button>
            <app-button variant="outline" size="md" [fullWidth]="true">Cancel</app-button>
          </div>
        </div>
      </app-tab>

      <app-tab label="Withdraw">
        <div class="space-y-6">
          <div>
            <h2 class="text-lg font-semibold text-ink mb-4">Where should we send your funds?</h2>
            <div class="space-y-3">
              <label class="p-4 border border-primary/50 rounded-[var(--r-md)] cursor-pointer hover:bg-primary/5 transition flex items-center gap-3 bg-primary/5">
                <input type="radio" name="destination" value="default" class="w-4 h-4" checked />
                <div>
                  <p class="font-semibold text-ink">Default Bank Account</p>
                  <p class="text-sm text-muted">Ending in 4242</p>
                </div>
              </label>

              <label class="p-4 border border-ink/20 rounded-[var(--r-md)] cursor-pointer hover:bg-surface transition flex items-center gap-3">
                <input type="radio" name="destination" value="other" class="w-4 h-4" />
                <div>
                  <p class="font-semibold text-ink">Add New Bank Account</p>
                  <p class="text-sm text-muted">Takes 2-3 business days to verify</p>
                </div>
              </label>
            </div>
          </div>

          <app-form-field
            label="Amount to Withdraw"
            type="number"
            placeholder="Enter amount"
            [required]="true"
            helper="Available balance: $1,250.00"
          />

          <app-card>
            <div class="space-y-2 text-sm">
              <div class="flex justify-between">
                <span class="text-muted">Processing Time</span>
                <span class="font-semibold text-ink">1-3 business days</span>
              </div>
              <div class="flex justify-between">
                <span class="text-muted">Withdrawal Fee</span>
                <span class="font-semibold text-ink">Free</span>
              </div>
            </div>
          </app-card>

          <div class="flex gap-3">
            <app-button variant="primary" size="md" [fullWidth]="true">Confirm Withdrawal</app-button>
            <app-button variant="outline" size="md" [fullWidth]="true">Cancel</app-button>
          </div>
        </div>
      </app-tab>

      <app-tab label="Recurring">
        <div class="space-y-6">
          <div>
            <h2 class="text-lg font-semibold text-ink mb-4">Set Up Automatic Deposits</h2>
            <p class="text-muted text-sm mb-6">Fund your account automatically on a regular schedule.</p>
          </div>

          <app-form-field
            label="Deposit Amount"
            type="number"
            placeholder="$100"
            [required]="true"
          />

          <div>
            <label class="block text-sm font-semibold text-ink mb-2">Frequency</label>
            <select class="input-field w-full">
              <option>Weekly</option>
              <option>Bi-weekly</option>
              <option selected>Monthly</option>
              <option>Quarterly</option>
            </select>
          </div>

          <app-card>
            <p class="text-sm text-muted mb-2">Next Deposit</p>
            <p class="font-semibold text-ink">April 1, 2024</p>
            <p class="text-sm text-muted mt-2">Every month on this date</p>
          </app-card>

          <div class="flex gap-3">
            <app-button variant="primary" size="md" [fullWidth]="true">Set Up Recurring</app-button>
            <app-button variant="outline" size="md" [fullWidth]="true">Cancel</app-button>
          </div>
        </div>
      </app-tab>
    </app-tabs>
  </div>
</main>
  `,
})
export class FundingPage {}
