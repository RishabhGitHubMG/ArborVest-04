import { Component, Input, Output, EventEmitter, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ModalComponent } from './modal';
import { ButtonComponent } from './button';
import { FormFieldComponent } from './form-field';
import { Portfolio } from '../models/portfolio.model';
import { InvestmentService } from '../services/investment.service';
import { TransactionService } from '../services/transaction.service';
import { StateService } from '../services/state.service';
import { AuthService } from '../services/auth.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-invest-modal',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    ModalComponent,
    ButtonComponent,
    FormFieldComponent,
  ],
  template: `
    <app-modal
      [isOpen]="isOpen"
      [title]="'Invest in ' + portfolio?.name"
      [closeable]="!isSubmitting"
      (closeEvent)="closeModal()"
    >
      <form [formGroup]="investmentForm" (ngSubmit)="onSubmit()" *ngIf="portfolio">
        <!-- Portfolio Summary -->
        <div class="bg-surface-secondary rounded-lg p-4 mb-6">
          <h3 class="text-sm font-semibold text-muted mb-3">Portfolio Details</h3>
          <div class="space-y-2">
            <div class="flex justify-between text-sm">
              <span class="text-muted">Risk Level:</span>
              <span class="font-medium text-ink capitalize">{{ portfolio.riskLevel }}</span>
            </div>
            <div class="flex justify-between text-sm">
              <span class="text-muted">Annual Fee:</span>
              <span class="font-medium text-ink">{{ portfolio.fee | number: '1.2-2' }}%</span>
            </div>
            <div class="flex justify-between text-sm">
              <span class="text-muted">Min Investment:</span>
              <span class="font-medium text-ink">\${{ portfolio.minInvestment }}</span>
            </div>
            <div class="flex justify-between text-sm">
              <span class="text-muted">YTD Return:</span>
              <span class="font-medium text-success">{{ portfolio.ytdReturn | number: '1.1-1' }}%</span>
            </div>
          </div>
        </div>

        <!-- Available Balance -->
        <div class="bg-accent/10 rounded-lg p-4 mb-6">
          <p class="text-xs text-muted mb-1">Available Balance</p>
          <p class="text-2xl font-bold text-ink">\${{ demoBalance | number: '1.2-2' }}</p>
        </div>

        <!-- Investment Amount Input -->
        <div class="mb-6">
          <label class="block text-sm font-semibold text-ink mb-2">
            Investment Amount
          </label>
          <div class="relative">
            <span class="absolute left-3 top-3 text-lg text-muted">\$</span>
            <input
              type="number"
              formControlName="amount"
              placeholder="Enter amount"
              class="w-full pl-8 pr-4 py-2 border border-ink/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-ink"
              min="1"
              step="0.01"
              aria-label="Investment amount"
              [disabled]="isSubmitting"
            />
          </div>
          <p *ngIf="amountError" class="text-xs text-danger mt-1">{{ amountError }}</p>
          <p class="text-xs text-muted mt-2">
            Minimum: \${{ portfolio.minInvestment }}
          </p>
        </div>

        <!-- Investment Type Selection -->
        <div class="mb-6">
          <label class="block text-sm font-semibold text-ink mb-3">
            Investment Type
          </label>
          <div class="space-y-2">
            <label class="flex items-center p-3 border border-ink/20 rounded-lg cursor-pointer hover:bg-surface-secondary transition"
              [class.ring-2]="investmentForm.get('type')?.value === 'one-time'"
              [class.ring-primary]="investmentForm.get('type')?.value === 'one-time'">
              <input
                type="radio"
                value="one-time"
                formControlName="type"
                [disabled]="isSubmitting"
                class="w-4 h-4"
                aria-label="One-time investment"
              />
              <span class="ml-3 text-sm font-medium text-ink">One-time Investment</span>
            </label>

            <label class="flex items-center p-3 border border-ink/20 rounded-lg cursor-pointer hover:bg-surface-secondary transition"
              [class.ring-2]="investmentForm.get('type')?.value === 'recurring'"
              [class.ring-primary]="investmentForm.get('type')?.value === 'recurring'">
              <input
                type="radio"
                value="recurring"
                formControlName="type"
                [disabled]="isSubmitting"
                class="w-4 h-4"
                aria-label="Recurring investment"
              />
              <span class="ml-3 text-sm font-medium text-ink">Recurring Investment</span>
            </label>
          </div>
        </div>

        <!-- Recurring Investment Settings -->
        <div *ngIf="investmentForm.get('type')?.value === 'recurring'" class="mb-6 p-4 bg-surface-secondary rounded-lg">
          <label class="block text-sm font-semibold text-ink mb-2">
            Investment Frequency
          </label>
          <select
            formControlName="frequency"
            class="w-full px-4 py-2 border border-ink/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-ink"
            [disabled]="isSubmitting"
            aria-label="Investment frequency"
          >
            <option value="weekly">Weekly</option>
            <option value="bi-weekly">Bi-weekly</option>
            <option value="monthly">Monthly</option>
            <option value="quarterly">Quarterly</option>
            <option value="yearly">Yearly</option>
          </select>
        </div>

        <!-- Terms and Conditions -->
        <div class="mb-6">
          <label class="flex items-start p-3 border border-ink/20 rounded-lg cursor-pointer hover:bg-surface-secondary transition">
            <input
              type="checkbox"
              formControlName="agreeTerms"
              [disabled]="isSubmitting"
              class="w-4 h-4 mt-1"
              aria-label="Agree to terms and conditions"
            />
            <span class="ml-3 text-xs text-muted">
              I agree to the investment terms and conditions, and understand the risks involved in investing.
            </span>
          </label>
          <p *ngIf="investmentForm.get('agreeTerms')?.hasError('required') && investmentForm.get('agreeTerms')?.touched" 
             class="text-xs text-danger mt-1">
            You must agree to the terms and conditions
          </p>
        </div>

        <!-- Fee Disclosure -->
        <div class="bg-warning/10 rounded-lg p-3 mb-6">
          <p class="text-xs text-ink">
            <span class="font-semibold">Investment Fee:</span> A {{ portfolio.fee }}% annual fee will be applied to your investment.
          </p>
          <p class="text-xs text-muted mt-1">
            Estimated annual cost: \${{ (investmentForm.get('amount')?.value * portfolio.fee / 100) || 0 | number: '1.2-2' }}
          </p>
        </div>

        <!-- Action Buttons -->
        <div class="flex gap-3 pt-6 border-t border-ink/10">
          <button
            type="button"
            (click)="closeModal()"
            class="flex-1 px-4 py-2 border border-ink/20 rounded-lg text-ink font-medium hover:bg-surface-secondary transition disabled:opacity-50"
            [disabled]="isSubmitting"
            aria-label="Cancel investment"
          >
            Cancel
          </button>
          <button
            type="submit"
            class="flex-1 px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition disabled:opacity-50 disabled:cursor-not-allowed"
            [disabled]="!investmentForm.valid || isSubmitting"
            [attr.aria-busy]="isSubmitting"
            aria-label="Confirm investment"
          >
            {{ isSubmitting ? 'Processing...' : 'Confirm Investment' }}
          </button>
        </div>

        <!-- Success/Error Messages -->
        <div *ngIf="successMessage" class="mt-4 p-3 bg-success/10 border border-success rounded-lg">
          <p class="text-sm text-success font-medium">{{ successMessage }}</p>
        </div>
        <div *ngIf="errorMessage" class="mt-4 p-3 bg-danger/10 border border-danger rounded-lg">
          <p class="text-sm text-danger font-medium">{{ errorMessage }}</p>
        </div>
      </form>
    </app-modal>
  `,
})
export class InvestModalComponent implements OnInit, OnDestroy {
  @Input() isOpen = false;
  @Input() portfolio: Portfolio | null = null;
  @Output() closeEvent = new EventEmitter<void>();
  @Output() investEvent = new EventEmitter<{ amount: number; type: string; frequency?: string }>();

  investmentForm!: FormGroup;
  isSubmitting = false;
  errorMessage = '';
  successMessage = '';
  demoBalance = 0;
  amountError = '';

  private destroy$ = new Subject<void>();
  private formBuilder = inject(FormBuilder);
  private investmentService = inject(InvestmentService);
  private transactionService = inject(TransactionService);
  private stateService = inject(StateService);
  private authService = inject(AuthService);

  ngOnInit(): void {
    this.initializeForm();
    this.subscribeToBalance();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private initializeForm(): void {
    this.investmentForm = this.formBuilder.group({
      amount: ['', [Validators.required, Validators.min(1)]],
      type: ['one-time', Validators.required],
      frequency: ['monthly'],
      agreeTerms: [false, Validators.requiredTrue],
    });

    this.investmentForm.get('amount')?.valueChanges.pipe(
      takeUntil(this.destroy$)
    ).subscribe(() => {
      this.validateAmount();
    });
  }

  private subscribeToBalance(): void {
    this.stateService.getDemoBalance()
      .pipe(takeUntil(this.destroy$))
      .subscribe(balance => {
        this.demoBalance = balance;
      });
  }

  private validateAmount(): void {
    const amount = this.investmentForm.get('amount')?.value;
    const minInvestment = this.portfolio?.minInvestment || 1;

    if (!amount) {
      this.amountError = '';
      return;
    }

    if (amount < minInvestment) {
      this.amountError = `Minimum investment is $${minInvestment}`;
    } else if (amount > this.demoBalance) {
      this.amountError = `Insufficient balance. Available: $${this.demoBalance}`;
    } else {
      this.amountError = '';
    }
  }

  onSubmit(): void {
    if (!this.investmentForm.valid || !this.portfolio) {
      return;
    }

    this.validateAmount();
    if (this.amountError) {
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';
    this.successMessage = '';

    const formValue = this.investmentForm.value;
    const amount = formValue.amount;
    const investmentType = formValue.type;
    const frequency = formValue.frequency;

    this.authService.getCurrentUser()
      .pipe(takeUntil(this.destroy$))
      .subscribe(user => {
        if (!user || !this.portfolio) {
          this.errorMessage = 'User not authenticated';
          this.isSubmitting = false;
          return;
        }

        if (!this.stateService.deductFromDemoBalance(amount)) {
          this.errorMessage = 'Insufficient balance';
          this.isSubmitting = false;
          return;
        }

        if (investmentType === 'one-time') {
          this.handleOneTimeInvestment(user.id, amount);
        } else {
          this.handleRecurringInvestment(user.id, amount, frequency);
        }
      });
  }

  private handleOneTimeInvestment(userId: string, amount: number): void {
    if (!this.portfolio) return;

    this.investmentService.investInPortfolio(
      userId,
      this.portfolio.id,
      this.portfolio.name,
      amount
    ).pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          this.stateService.addInvestment({
            portfolioId: this.portfolio!.id,
            amount,
            shares: amount / 100,
          });

          this.transactionService.addTransaction({
            userId,
            type: 'investment',
            amount: -amount,
            currency: 'USD',
            description: `Investment in ${this.portfolio!.name}`,
            status: 'completed',
            date: new Date(),
            reference_id: `INV-${Date.now()}`,
          }).pipe(takeUntil(this.destroy$)).subscribe(() => {
            this.successMessage = `Successfully invested $${amount} in ${this.portfolio!.name}!`;
            this.isSubmitting = false;
            this.investEvent.emit({ amount, type: investmentType });
            setTimeout(() => this.closeModal(), 1500);
          });
        },
        error: (error) => {
          this.errorMessage = 'Investment failed. Please try again.';
          this.stateService.addToDemoBalance(amount);
          this.isSubmitting = false;
        },
      });
  }

  private handleRecurringInvestment(userId: string, amount: number, frequency: string): void {
    if (!this.portfolio) return;

    this.transactionService.createRecurringInvestment({
      userId,
      portfolioId: this.portfolio.id,
      portfolioName: this.portfolio.name,
      amount,
      frequency: frequency as any,
      status: 'active',
      startDate: new Date(),
      nextExecutionDate: this.calculateNextExecutionDate(frequency),
      totalInvested: amount,
      executionCount: 1,
    }).pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          this.stateService.addInvestment({
            portfolioId: this.portfolio!.id,
            amount,
            shares: amount / 100,
          });

          this.successMessage = `Recurring investment of $${amount} ${frequency} started for ${this.portfolio!.name}!`;
          this.isSubmitting = false;
          this.investEvent.emit({ amount, type: investmentType, frequency });
          setTimeout(() => this.closeModal(), 1500);
        },
        error: (error) => {
          this.errorMessage = 'Recurring investment setup failed. Please try again.';
          this.stateService.addToDemoBalance(amount);
          this.isSubmitting = false;
        },
      });
  }

  private calculateNextExecutionDate(frequency: string): Date {
    const now = new Date();
    const nextDate = new Date(now);

    switch (frequency) {
      case 'weekly':
        nextDate.setDate(nextDate.getDate() + 7);
        break;
      case 'bi-weekly':
        nextDate.setDate(nextDate.getDate() + 14);
        break;
      case 'monthly':
        nextDate.setMonth(nextDate.getMonth() + 1);
        break;
      case 'quarterly':
        nextDate.setMonth(nextDate.getMonth() + 3);
        break;
      case 'yearly':
        nextDate.setFullYear(nextDate.getFullYear() + 1);
        break;
    }

    return nextDate;
  }

  closeModal(): void {
    this.investmentForm.reset({ type: 'one-time', frequency: 'monthly', agreeTerms: false });
    this.errorMessage = '';
    this.successMessage = '';
    this.amountError = '';
    this.isSubmitting = false;
    this.closeEvent.emit();
  }
}
