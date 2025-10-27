import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { delay, tap, map, catchError } from 'rxjs/operators';
import { User, MOCK_USER } from '../models/user.model';

export interface AuthCredentials {
  email: string;
  password: string;
}

export interface AuthToken {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  tokenType: string;
}

export interface SignupData extends AuthCredentials {
  firstName: string;
  lastName: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private currentUser$ = new BehaviorSubject<User | null>(null);
  private authToken$ = new BehaviorSubject<AuthToken | null>(null);
  private isAuthenticated$ = new BehaviorSubject<boolean>(false);
  private loading$ = new BehaviorSubject<boolean>(false);
  private error$ = new BehaviorSubject<string | null>(null);

  private readonly TOKEN_KEY = 'auth_token';
  private readonly USER_KEY = 'auth_user';
  private readonly REFRESH_TOKEN_KEY = 'refresh_token';

  constructor() {
    this.initializeAuth();
  }

  private initializeAuth(): void {
    try {
      const storedToken = localStorage.getItem(this.TOKEN_KEY);
      const storedUser = localStorage.getItem(this.USER_KEY);

      if (storedToken && storedUser) {
        const token = JSON.parse(storedToken);
        const user = JSON.parse(storedUser);

        if (this.isTokenValid(token)) {
          this.authToken$.next(token);
          this.currentUser$.next(user);
          this.isAuthenticated$.next(true);
        } else {
          this.clearAuth();
        }
      }
    } catch (error) {
      console.error('Failed to initialize auth', error);
      this.clearAuth();
    }
  }

  private isTokenValid(token: AuthToken): boolean {
    const expiresAt = token.expiresIn * 1000;
    return Date.now() < expiresAt;
  }

  private generateToken(userId: string): AuthToken {
    const now = Date.now();
    const expiresIn = now + 24 * 60 * 60 * 1000;

    return {
      accessToken: `token_${userId}_${now}`,
      refreshToken: `refresh_${userId}_${now}`,
      expiresIn,
      tokenType: 'Bearer',
    };
  }

  private saveAuthData(user: User, token: AuthToken): void {
    try {
      localStorage.setItem(this.TOKEN_KEY, JSON.stringify(token));
      localStorage.setItem(this.USER_KEY, JSON.stringify(user));
      localStorage.setItem(this.REFRESH_TOKEN_KEY, token.refreshToken);
    } catch (error) {
      console.error('Failed to save auth data', error);
    }
  }

  private clearAuth(): void {
    try {
      localStorage.removeItem(this.TOKEN_KEY);
      localStorage.removeItem(this.USER_KEY);
      localStorage.removeItem(this.REFRESH_TOKEN_KEY);
    } catch (error) {
      console.error('Failed to clear auth data', error);
    }
  }

  login(credentials: AuthCredentials): Observable<{ user: User; token: AuthToken }> {
    this.loading$.next(true);
    this.error$.next(null);

    return of(null).pipe(
      delay(1000),
      map(() => {
        if (!this.validateEmail(credentials.email)) {
          throw new Error('Invalid email format');
        }
        if (credentials.password.length < 6) {
          throw new Error('Password must be at least 6 characters');
        }

        const user: User = {
          ...MOCK_USER,
          id: Date.now().toString(),
          email: credentials.email,
        };

        const token = this.generateToken(user.id);

        this.currentUser$.next(user);
        this.authToken$.next(token);
        this.isAuthenticated$.next(true);
        this.saveAuthData(user, token);

        return { user, token };
      }),
      tap(() => this.loading$.next(false)),
      catchError((error) => {
        this.error$.next(error.message);
        this.loading$.next(false);
        return throwError(() => error);
      }),
    );
  }

  signup(data: SignupData): Observable<{ user: User; token: AuthToken }> {
    this.loading$.next(true);
    this.error$.next(null);

    return of(null).pipe(
      delay(1200),
      map(() => {
        if (!this.validateEmail(data.email)) {
          throw new Error('Invalid email format');
        }
        if (data.password.length < 6) {
          throw new Error('Password must be at least 6 characters');
        }
        if (!data.firstName.trim()) {
          throw new Error('First name is required');
        }
        if (!data.lastName.trim()) {
          throw new Error('Last name is required');
        }

        const user: User = {
          id: Date.now().toString(),
          email: data.email,
          firstName: data.firstName,
          lastName: data.lastName,
          createdAt: new Date(),
          region: 'US',
          currency: 'USD',
          riskProfile: 'balanced',
          kyc_status: 'pending',
        };

        const token = this.generateToken(user.id);

        this.currentUser$.next(user);
        this.authToken$.next(token);
        this.isAuthenticated$.next(true);
        this.saveAuthData(user, token);

        return { user, token };
      }),
      tap(() => this.loading$.next(false)),
      catchError((error) => {
        this.error$.next(error.message);
        this.loading$.next(false);
        return throwError(() => error);
      }),
    );
  }

  logout(): Observable<boolean> {
    this.loading$.next(true);

    return of(true).pipe(
      delay(300),
      tap(() => {
        this.currentUser$.next(null);
        this.authToken$.next(null);
        this.isAuthenticated$.next(false);
        this.clearAuth();
        this.loading$.next(false);
      }),
    );
  }

  refreshToken(): Observable<AuthToken> {
    this.loading$.next(true);
    this.error$.next(null);

    return of(null).pipe(
      delay(500),
      map(() => {
        const currentUser = this.currentUser$.value;
        if (!currentUser) {
          throw new Error('No user logged in');
        }

        const newToken = this.generateToken(currentUser.id);
        this.authToken$.next(newToken);
        this.saveAuthData(currentUser, newToken);
        return newToken;
      }),
      tap(() => this.loading$.next(false)),
      catchError((error) => {
        this.error$.next(error.message);
        this.loading$.next(false);
        this.clearAuth();
        return throwError(() => error);
      }),
    );
  }

  getCurrentUser(): Observable<User | null> {
    return this.currentUser$.asObservable();
  }

  getAuthToken(): Observable<AuthToken | null> {
    return this.authToken$.asObservable();
  }

  isAuthenticated(): Observable<boolean> {
    return this.isAuthenticated$.asObservable();
  }

  getAccessToken(): string | null {
    return this.authToken$.value?.accessToken || null;
  }

  getLoading(): Observable<boolean> {
    return this.loading$.asObservable();
  }

  getError(): Observable<string | null> {
    return this.error$.asObservable();
  }

  clearError(): void {
    this.error$.next(null);
  }

  private validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  updateUserProfile(updates: Partial<User>): Observable<User> {
    const currentUser = this.currentUser$.value;
    if (!currentUser) {
      return throwError(() => new Error('No user logged in'));
    }

    const updatedUser = { ...currentUser, ...updates };
    this.currentUser$.next(updatedUser);

    try {
      localStorage.setItem(this.USER_KEY, JSON.stringify(updatedUser));
    } catch (error) {
      console.error('Failed to save user profile', error);
    }

    return of(updatedUser).pipe(delay(300));
  }

  verifyKYC(kycData: { documentId: string; documentType: string }): Observable<{ status: string }> {
    return of(null).pipe(
      delay(2000),
      map(() => {
        const currentUser = this.currentUser$.value;
        if (!currentUser) {
          throw new Error('No user logged in');
        }

        const updatedUser = { ...currentUser, kyc_status: 'verified' as const };
        this.currentUser$.next(updatedUser);

        try {
          localStorage.setItem(this.USER_KEY, JSON.stringify(updatedUser));
        } catch (error) {
          console.error('Failed to save KYC status', error);
        }

        return { status: 'verified' };
      }),
      catchError((error) => {
        this.error$.next(error.message);
        return throwError(() => error);
      }),
    );
  }
}
