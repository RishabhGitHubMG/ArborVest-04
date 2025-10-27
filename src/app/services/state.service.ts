import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, combineLatest } from 'rxjs';
import { map } from 'rxjs/operators';

export interface AppState {
  demoBalance: number;
  isAuthenticated: boolean;
  currentUserId: string | null;
  selectedPortfolioId: string | null;
  investmentHistory: Array<{
    id: string;
    portfolioId: string;
    amount: number;
    date: Date;
    shares: number;
  }>;
  transactionHistory: Array<{
    id: string;
    type: 'deposit' | 'withdrawal' | 'investment' | 'dividend' | 'fee';
    amount: number;
    date: Date;
    description: string;
  }>;
  portfolioState: Map<string, { shares: number; value: number }>;
}

const initialState: AppState = {
  demoBalance: 10000,
  isAuthenticated: false,
  currentUserId: null,
  selectedPortfolioId: null,
  investmentHistory: [],
  transactionHistory: [],
  portfolioState: new Map(),
};

@Injectable({
  providedIn: 'root',
})
export class StateService {
  private state$ = new BehaviorSubject<AppState>(initialState);
  private demoBalance$ = new BehaviorSubject<number>(initialState.demoBalance);
  private isAuthenticated$ = new BehaviorSubject<boolean>(false);
  private currentUserId$ = new BehaviorSubject<string | null>(null);
  private selectedPortfolioId$ = new BehaviorSubject<string | null>(null);
  private investmentHistory$ = new BehaviorSubject<AppState['investmentHistory']>(
    [],
  );
  private transactionHistory$ = new BehaviorSubject<AppState['transactionHistory']>([]);
  private portfolioState$ = new BehaviorSubject<
    Map<string, { shares: number; value: number }>
  >(new Map());

  constructor() {
    this.initializeFromLocalStorage();
  }

  private initializeFromLocalStorage(): void {
    try {
      const stored = localStorage.getItem('arbor-vest-state');
      if (stored) {
        const parsed = JSON.parse(stored);
        this.demoBalance$.next(parsed.demoBalance || initialState.demoBalance);
        this.investmentHistory$.next(parsed.investmentHistory || []);
        this.transactionHistory$.next(parsed.transactionHistory || []);
      }
    } catch (error) {
      console.error('Failed to load state from localStorage', error);
    }
  }

  private saveToLocalStorage(): void {
    try {
      const state = {
        demoBalance: this.demoBalance$.value,
        investmentHistory: this.investmentHistory$.value,
        transactionHistory: this.transactionHistory$.value,
      };
      localStorage.setItem('arbor-vest-state', JSON.stringify(state));
    } catch (error) {
      console.error('Failed to save state to localStorage', error);
    }
  }

  getState(): Observable<AppState> {
    return this.state$.asObservable();
  }

  getDemoBalance(): Observable<number> {
    return this.demoBalance$.asObservable();
  }

  setDemoBalance(balance: number): void {
    this.demoBalance$.next(Math.max(0, balance));
    this.saveToLocalStorage();
  }

  addToDemoBalance(amount: number): void {
    const current = this.demoBalance$.value;
    this.demoBalance$.next(Math.max(0, current + amount));
    this.saveToLocalStorage();
  }

  deductFromDemoBalance(amount: number): boolean {
    const current = this.demoBalance$.value;
    if (current >= amount) {
      this.demoBalance$.next(current - amount);
      this.saveToLocalStorage();
      return true;
    }
    return false;
  }

  isAuthenticated(): Observable<boolean> {
    return this.isAuthenticated$.asObservable();
  }

  setAuthenticated(authenticated: boolean, userId?: string | null): void {
    this.isAuthenticated$.next(authenticated);
    if (userId) {
      this.currentUserId$.next(userId);
    } else if (!authenticated) {
      this.currentUserId$.next(null);
    }
  }

  getCurrentUserId(): Observable<string | null> {
    return this.currentUserId$.asObservable();
  }

  getSelectedPortfolioId(): Observable<string | null> {
    return this.selectedPortfolioId$.asObservable();
  }

  setSelectedPortfolioId(portfolioId: string | null): void {
    this.selectedPortfolioId$.next(portfolioId);
  }

  addInvestment(investment: {
    portfolioId: string;
    amount: number;
    shares: number;
  }): void {
    const history = this.investmentHistory$.value;
    const newInvestment = {
      id: Date.now().toString(),
      ...investment,
      date: new Date(),
    };
    this.investmentHistory$.next([...history, newInvestment]);

    const portfolioState = this.portfolioState$.value;
    const current = portfolioState.get(investment.portfolioId) || {
      shares: 0,
      value: 0,
    };
    portfolioState.set(investment.portfolioId, {
      shares: current.shares + investment.shares,
      value: current.value + investment.amount,
    });
    this.portfolioState$.next(new Map(portfolioState));

    this.saveToLocalStorage();
  }

  getInvestmentHistory(): Observable<AppState['investmentHistory']> {
    return this.investmentHistory$.asObservable();
  }

  getInvestmentsForPortfolio(portfolioId: string): Observable<typeof initialState.investmentHistory> {
    return this.investmentHistory$.pipe(
      map((history) =>
        history.filter((inv) => inv.portfolioId === portfolioId),
      ),
    );
  }

  addTransaction(transaction: {
    type: 'deposit' | 'withdrawal' | 'investment' | 'dividend' | 'fee';
    amount: number;
    description: string;
  }): void {
    const history = this.transactionHistory$.value;
    const newTransaction = {
      id: Date.now().toString(),
      ...transaction,
      date: new Date(),
    };
    this.transactionHistory$.next([...history, newTransaction]);
    this.saveToLocalStorage();
  }

  getTransactionHistory(): Observable<AppState['transactionHistory']> {
    return this.transactionHistory$.asObservable();
  }

  getPortfolioState(): Observable<
    Map<string, { shares: number; value: number }>
  > {
    return this.portfolioState$.asObservable();
  }

  getPortfolioHoldingValue(portfolioId: string): Observable<number> {
    return this.portfolioState$.pipe(
      map((state) => {
        const holding = state.get(portfolioId);
        return holding ? holding.value : 0;
      }),
    );
  }

  getPortfolioHoldingShares(portfolioId: string): Observable<number> {
    return this.portfolioState$.pipe(
      map((state) => {
        const holding = state.get(portfolioId);
        return holding ? holding.shares : 0;
      }),
    );
  }

  getTotalInvestedAmount(): Observable<number> {
    return this.investmentHistory$.pipe(
      map((history) =>
        history.reduce((sum, inv) => sum + inv.amount, 0),
      ),
    );
  }

  resetDemoState(): void {
    this.demoBalance$.next(initialState.demoBalance);
    this.investmentHistory$.next([]);
    this.transactionHistory$.next([]);
    this.portfolioState$.next(new Map());
    localStorage.removeItem('arbor-vest-state');
  }
}
