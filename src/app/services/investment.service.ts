import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { UserPortfolio } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class InvestmentService {
  private userPortfolios$ = new BehaviorSubject<UserPortfolio[]>([]);
  private totalInvestedValue$ = new BehaviorSubject<number>(0);
  private totalGainLoss$ = new BehaviorSubject<number>(0);
  private loading$ = new BehaviorSubject<boolean>(false);
  private error$ = new BehaviorSubject<string | null>(null);

  constructor() {
    this.initializePortfolios();
  }

  private initializePortfolios(): void {
    this.loading$.next(true);
    of([])
      .pipe(delay(300))
      .subscribe({
        next: (portfolios) => {
          this.userPortfolios$.next(portfolios);
          this.calculateTotals();
          this.loading$.next(false);
        },
        error: (err) => {
          this.error$.next('Failed to load portfolios');
          this.loading$.next(false);
        },
      });
  }

  private calculateTotals(): void {
    const portfolios = this.userPortfolios$.value;
    const totalInvested = portfolios.reduce((sum, p) => sum + p.value, 0);
    const totalGainLoss = portfolios.reduce((sum, p) => sum + p.pl, 0);

    this.totalInvestedValue$.next(totalInvested);
    this.totalGainLoss$.next(totalGainLoss);
  }

  getUserPortfolios(userId?: string): Observable<UserPortfolio[]> {
    if (userId) {
      return new Observable((observer) => {
        const userPortfolios = this.userPortfolios$.value.filter(
          (p) => p.userId === userId,
        );
        observer.next(userPortfolios);
        observer.complete();
      });
    }
    return this.userPortfolios$.asObservable();
  }

  getPortfolioById(id: string): Observable<UserPortfolio | undefined> {
    return new Observable((observer) => {
      const portfolio = this.userPortfolios$.value.find((p) => p.id === id);
      observer.next(portfolio);
      observer.complete();
    });
  }

  addPortfolioInvestment(
    investment: Omit<UserPortfolio, 'id' | 'created_at'>,
  ): Observable<UserPortfolio> {
    return new Observable((observer) => {
      const newInvestment: UserPortfolio = {
        ...investment,
        id: Date.now().toString(),
      };
      const current = this.userPortfolios$.value;
      this.userPortfolios$.next([...current, newInvestment]);
      this.calculateTotals();
      observer.next(newInvestment);
      observer.complete();
    }).pipe(delay(500));
  }

  updatePortfolioInvestment(
    id: string,
    updates: Partial<UserPortfolio>,
  ): Observable<UserPortfolio | null> {
    return new Observable((observer) => {
      const current = this.userPortfolios$.value;
      const investment = current.find((p) => p.id === id);

      if (investment) {
        const updated = { ...investment, ...updates };
        const index = current.indexOf(investment);
        current[index] = updated;
        this.userPortfolios$.next([...current]);
        this.calculateTotals();
        observer.next(updated);
      } else {
        observer.next(null);
      }
      observer.complete();
    }).pipe(delay(300));
  }

  deletePortfolioInvestment(id: string): Observable<boolean> {
    return new Observable((observer) => {
      const current = this.userPortfolios$.value;
      const filtered = current.filter((p) => p.id !== id);
      this.userPortfolios$.next(filtered);
      this.calculateTotals();
      observer.next(true);
      observer.complete();
    }).pipe(delay(300));
  }

  investInPortfolio(
    userId: string,
    portfolioId: string,
    portfolioName: string,
    amount: number,
  ): Observable<UserPortfolio> {
    return new Observable((observer) => {
      const newInvestment: UserPortfolio = {
        id: Date.now().toString(),
        userId,
        portfolioId,
        portfolioName,
        shares: amount / 100,
        value: amount,
        cost_basis: amount,
        pl: 0,
        pl_percentage: 0,
        created_at: new Date(),
      };

      const current = this.userPortfolios$.value;
      this.userPortfolios$.next([...current, newInvestment]);
      this.calculateTotals();
      observer.next(newInvestment);
      observer.complete();
    }).pipe(delay(600));
  }

  getTotalInvestedValue(): Observable<number> {
    return this.totalInvestedValue$.asObservable();
  }

  getTotalGainLoss(): Observable<number> {
    return this.totalGainLoss$.asObservable();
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
