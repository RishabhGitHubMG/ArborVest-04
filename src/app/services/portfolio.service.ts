import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Portfolio, MOCK_PORTFOLIOS } from '../models/portfolio.model';

@Injectable({
  providedIn: 'root',
})
export class PortfolioService {
  private portfolios$ = new BehaviorSubject<Portfolio[]>([]);
  private selectedPortfolio$ = new BehaviorSubject<Portfolio | null>(null);
  private loading$ = new BehaviorSubject<boolean>(false);
  private error$ = new BehaviorSubject<string | null>(null);

  constructor() {
    this.loadPortfolios();
  }

  private loadPortfolios(): void {
    this.loading$.next(true);
    of(MOCK_PORTFOLIOS)
      .pipe(delay(300))
      .subscribe({
        next: (portfolios) => {
          this.portfolios$.next(portfolios);
          this.loading$.next(false);
        },
        error: (err) => {
          this.error$.next('Failed to load portfolios');
          this.loading$.next(false);
        },
      });
  }

  getPortfolios(): Observable<Portfolio[]> {
    return this.portfolios$.asObservable();
  }

  getPortfolioById(id: string): Observable<Portfolio | undefined> {
    return new Observable((observer) => {
      const portfolio = this.portfolios$.value.find((p) => p.id === id);
      observer.next(portfolio);
      observer.complete();
    });
  }

  getPortfolioBySlug(slug: string): Observable<Portfolio | undefined> {
    return new Observable((observer) => {
      const portfolio = this.portfolios$.value.find((p) => p.slug === slug);
      observer.next(portfolio);
      observer.complete();
    });
  }

  selectPortfolio(portfolio: Portfolio): void {
    this.selectedPortfolio$.next(portfolio);
  }

  getSelectedPortfolio(): Observable<Portfolio | null> {
    return this.selectedPortfolio$.asObservable();
  }

  clearSelectedPortfolio(): void {
    this.selectedPortfolio$.next(null);
  }

  searchPortfolios(query: string): Observable<Portfolio[]> {
    const lowerQuery = query.toLowerCase();
    const filtered = this.portfolios$.value.filter(
      (p) =>
        p.name.toLowerCase().includes(lowerQuery) ||
        p.description.toLowerCase().includes(lowerQuery),
    );
    return of(filtered).pipe(delay(200));
  }

  getPortfoliosByRiskLevel(
    riskLevel: 'conservative' | 'balanced' | 'growth',
  ): Observable<Portfolio[]> {
    const filtered = this.portfolios$.value.filter(
      (p) => p.riskLevel === riskLevel,
    );
    return of(filtered).pipe(delay(200));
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
}
