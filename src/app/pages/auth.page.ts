import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { ButtonComponent } from '../components/button';
import { CardComponent } from '../components/card';
import { AuthService } from '../services/auth.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterLink, ButtonComponent, CardComponent],
  template: `
    <main class="min-h-screen bg-gradient-to-br from-bg to-surface flex items-center justify-center px-4 py-12">
      <div class="w-full max-w-md">
        <!-- Logo -->
        <div class="text-center mb-8">
          <a routerLink="/" class="inline-flex items-center gap-2 hover:opacity-80 transition">
            <div class="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-lg">A</div>
            <span class="font-serif text-xl font-bold text-ink">ArborVest</span>
          </a>
        </div>

        <!-- Signup Form -->
        <div *ngIf="!isLoginMode">
          <app-card size="large">
            <div class="text-center mb-6">
              <h1 class="text-2xl font-bold text-ink mb-2">Create your account</h1>
              <p class="text-muted text-sm">Start investing in under 3 minutes</p>
            </div>

            <form [formGroup]="signupForm" (ngSubmit)="handleSignup()" class="space-y-4">
              <!-- First Name -->
              <div>
                <label class="block text-sm font-semibold text-ink mb-2">First Name</label>
                <input
                  type="text"
                  formControlName="firstName"
                  placeholder="John"
                  class="w-full px-4 py-2 border border-ink/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-ink"
                  [disabled]="isSubmitting"
                  aria-label="First name"
                />
                <p *ngIf="signupForm.get('firstName')?.hasError('required') && signupForm.get('firstName')?.touched" 
                   class="text-xs text-danger mt-1">First name is required</p>
              </div>

              <!-- Last Name -->
              <div>
                <label class="block text-sm font-semibold text-ink mb-2">Last Name</label>
                <input
                  type="text"
                  formControlName="lastName"
                  placeholder="Doe"
                  class="w-full px-4 py-2 border border-ink/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-ink"
                  [disabled]="isSubmitting"
                  aria-label="Last name"
                />
                <p *ngIf="signupForm.get('lastName')?.hasError('required') && signupForm.get('lastName')?.touched" 
                   class="text-xs text-danger mt-1">Last name is required</p>
              </div>

              <!-- Email -->
              <div>
                <label class="block text-sm font-semibold text-ink mb-2">Email</label>
                <input
                  type="email"
                  formControlName="email"
                  placeholder="your@email.com"
                  class="w-full px-4 py-2 border border-ink/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-ink"
                  [disabled]="isSubmitting"
                  aria-label="Email address"
                />
                <p *ngIf="signupForm.get('email')?.hasError('required') && signupForm.get('email')?.touched" 
                   class="text-xs text-danger mt-1">Email is required</p>
                <p *ngIf="signupForm.get('email')?.hasError('email') && signupForm.get('email')?.touched" 
                   class="text-xs text-danger mt-1">Please enter a valid email</p>
              </div>

              <!-- Password -->
              <div>
                <label class="block text-sm font-semibold text-ink mb-2">Password</label>
                <input
                  type="password"
                  formControlName="password"
                  placeholder="At least 6 characters"
                  class="w-full px-4 py-2 border border-ink/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-ink"
                  [disabled]="isSubmitting"
                  aria-label="Password"
                />
                <p *ngIf="signupForm.get('password')?.hasError('required') && signupForm.get('password')?.touched" 
                   class="text-xs text-danger mt-1">Password is required</p>
                <p *ngIf="signupForm.get('password')?.hasError('minlength') && signupForm.get('password')?.touched" 
                   class="text-xs text-danger mt-1">Password must be at least 6 characters</p>
              </div>

              <!-- Confirm Password -->
              <div>
                <label class="block text-sm font-semibold text-ink mb-2">Confirm Password</label>
                <input
                  type="password"
                  formControlName="confirmPassword"
                  placeholder="Confirm password"
                  class="w-full px-4 py-2 border border-ink/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-ink"
                  [disabled]="isSubmitting"
                  aria-label="Confirm password"
                />
                <p *ngIf="passwordMismatch" class="text-xs text-danger mt-1">Passwords do not match</p>
              </div>

              <!-- Terms Checkbox -->
              <div class="flex items-start gap-2">
                <input
                  type="checkbox"
                  formControlName="termsAccepted"
                  id="terms"
                  class="w-4 h-4 cursor-pointer mt-1"
                  [disabled]="isSubmitting"
                  aria-label="Agree to terms and conditions"
                />
                <label for="terms" class="text-sm text-muted cursor-pointer">
                  I agree to the <a routerLink="/terms" class="text-primary hover:underline">Terms of Service</a> and
                  <a routerLink="/privacy" class="text-primary hover:underline">Privacy Policy</a>
                </label>
              </div>
              <p *ngIf="signupForm.get('termsAccepted')?.hasError('required') && signupForm.get('termsAccepted')?.touched" 
                 class="text-xs text-danger mt-1">You must accept the terms and conditions</p>

              <!-- Error Message -->
              <div *ngIf="errorMessage" class="p-3 bg-danger/10 border border-danger rounded-lg">
                <p class="text-sm text-danger">{{ errorMessage }}</p>
              </div>

              <!-- Submit Button -->
              <button
                type="submit"
                class="w-full px-4 py-2 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dark transition disabled:opacity-50 disabled:cursor-not-allowed"
                [disabled]="!signupForm.valid || isSubmitting"
                [attr.aria-busy]="isSubmitting"
                aria-label="Create account"
              >
                {{ isSubmitting ? 'Creating account...' : 'Create Account' }}
              </button>

              <p class="text-center text-muted text-sm">
                Already have an account?
                <button
                  type="button"
                  (click)="toggleMode()"
                  class="text-primary hover:underline font-semibold"
                  aria-label="Switch to login"
                >
                  Sign in
                </button>
              </p>
            </form>
          </app-card>
        </div>

        <!-- Login Form -->
        <div *ngIf="isLoginMode">
          <app-card size="large">
            <div class="text-center mb-6">
              <h1 class="text-2xl font-bold text-ink mb-2">Sign in to your account</h1>
              <p class="text-muted text-sm">Welcome back to ArborVest</p>
            </div>

            <form [formGroup]="loginForm" (ngSubmit)="handleLogin()" class="space-y-4">
              <!-- Email -->
              <div>
                <label class="block text-sm font-semibold text-ink mb-2">Email</label>
                <input
                  type="email"
                  formControlName="email"
                  placeholder="your@email.com"
                  class="w-full px-4 py-2 border border-ink/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-ink"
                  [disabled]="isSubmitting"
                  aria-label="Email address"
                />
                <p *ngIf="loginForm.get('email')?.hasError('required') && loginForm.get('email')?.touched" 
                   class="text-xs text-danger mt-1">Email is required</p>
                <p *ngIf="loginForm.get('email')?.hasError('email') && loginForm.get('email')?.touched" 
                   class="text-xs text-danger mt-1">Please enter a valid email</p>
              </div>

              <!-- Password -->
              <div>
                <label class="block text-sm font-semibold text-ink mb-2">Password</label>
                <input
                  type="password"
                  formControlName="password"
                  placeholder="Enter your password"
                  class="w-full px-4 py-2 border border-ink/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-ink"
                  [disabled]="isSubmitting"
                  aria-label="Password"
                />
                <p *ngIf="loginForm.get('password')?.hasError('required') && loginForm.get('password')?.touched" 
                   class="text-xs text-danger mt-1">Password is required</p>
              </div>

              <!-- Remember Me -->
              <div class="flex items-center justify-between">
                <label class="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    formControlName="rememberMe"
                    class="w-4 h-4"
                    [disabled]="isSubmitting"
                    aria-label="Remember me"
                  />
                  <span class="text-muted">Remember me</span>
                </label>
                <a href="#forgot" class="text-primary hover:underline text-sm">Forgot password?</a>
              </div>

              <!-- Error Message -->
              <div *ngIf="errorMessage" class="p-3 bg-danger/10 border border-danger rounded-lg">
                <p class="text-sm text-danger">{{ errorMessage }}</p>
              </div>

              <!-- Submit Button -->
              <button
                type="submit"
                class="w-full px-4 py-2 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dark transition disabled:opacity-50 disabled:cursor-not-allowed"
                [disabled]="!loginForm.valid || isSubmitting"
                [attr.aria-busy]="isSubmitting"
                aria-label="Sign in"
              >
                {{ isSubmitting ? 'Signing in...' : 'Sign In' }}
              </button>

              <p class="text-center text-muted text-sm">
                Don't have an account?
                <button
                  type="button"
                  (click)="toggleMode()"
                  class="text-primary hover:underline font-semibold"
                  aria-label="Switch to signup"
                >
                  Create one
                </button>
              </p>
            </form>
          </app-card>
        </div>

        <!-- Footer -->
        <p class="text-center text-muted text-xs mt-6">
          Protected by enterprise-grade security • No credit card required
        </p>
      </div>
    </main>
  `,
})
export class AuthPage implements OnInit, OnDestroy {
  isLoginMode = true;
  isSubmitting = false;
  errorMessage = '';
  passwordMismatch = false;

  loginForm!: FormGroup;
  signupForm!: FormGroup;

  private destroy$ = new Subject<void>();
  private formBuilder = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  ngOnInit(): void {
    this.initializeForms();
    this.checkReturnUrl();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private initializeForms(): void {
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rememberMe: [false],
    });

    this.signupForm = this.formBuilder.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],
      termsAccepted: [false, Validators.requiredTrue],
    });

    this.signupForm.get('password')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        this.checkPasswordMatch();
      });

    this.signupForm.get('confirmPassword')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        this.checkPasswordMatch();
      });
  }

  private checkPasswordMatch(): void {
    const password = this.signupForm.get('password')?.value;
    const confirmPassword = this.signupForm.get('confirmPassword')?.value;
    this.passwordMismatch = password !== confirmPassword && confirmPassword.length > 0;
  }

  private checkReturnUrl(): void {
    this.route.queryParams.pipe(takeUntil(this.destroy$)).subscribe((params) => {
      if (params['returnUrl']) {
        sessionStorage.setItem('returnUrl', params['returnUrl']);
      }
    });
  }

  toggleMode(): void {
    this.isLoginMode = !this.isLoginMode;
    this.errorMessage = '';
  }

  handleLogin(): void {
    if (!this.loginForm.valid) return;

    this.isSubmitting = true;
    this.errorMessage = '';

    const credentials = {
      email: this.loginForm.get('email')?.value,
      password: this.loginForm.get('password')?.value,
    };

    this.authService.login(credentials)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          const returnUrl = sessionStorage.getItem('returnUrl') || '/dashboard';
          sessionStorage.removeItem('returnUrl');
          this.router.navigateByUrl(returnUrl);
        },
        error: (error) => {
          this.errorMessage = error.message || 'Login failed. Please try again.';
          this.isSubmitting = false;
        },
      });
  }

  handleSignup(): void {
    if (!this.signupForm.valid || this.passwordMismatch) return;

    this.isSubmitting = true;
    this.errorMessage = '';

    const signupData = {
      firstName: this.signupForm.get('firstName')?.value,
      lastName: this.signupForm.get('lastName')?.value,
      email: this.signupForm.get('email')?.value,
      password: this.signupForm.get('password')?.value,
    };

    this.authService.signup(signupData)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          this.router.navigate(['/onboarding']);
        },
        error: (error) => {
          this.errorMessage = error.message || 'Signup failed. Please try again.';
          this.isSubmitting = false;
        },
      });
  }
}
