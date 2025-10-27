import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import {
  Transaction,
  Order,
  RecurringInvestment,
  MOCK_TRANSACTIONS,
  MOCK_RECURRING_INVESTMENTS,
} from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class TransactionService {
  private transactions$ = new BehaviorSubject<Transaction[]>([]);
  private orders$ = new BehaviorSubject<Order[]>([]);
  private recurringInvestments$ = new BehaviorSubject<RecurringInvestment[]>([]);
  private walletBalance$ = new BehaviorSubject<number>(0);
  private loading$ = new BehaviorSubject<boolean>(false);
  private error$ = new BehaviorSubject<string | null>(null);

  constructor() {
    this.initializeTransactions();
    this.calculateWalletBalance();
  }

  private initializeTransactions(): void {
    this.loading$.next(true);
    of(MOCK_TRANSACTIONS)
      .pipe(delay(300))
      .subscribe({
        next: (transactions) => {
          this.transactions$.next(transactions);
          this.loading$.next(false);
          this.calculateWalletBalance();
        },
        error: (err) => {
          this.error$.next('Failed to load transactions');
          this.loading$.next(false);
        },
      });

    of(MOCK_RECURRING_INVESTMENTS)
      .pipe(delay(300))
      .subscribe({
        next: (investments) => {
          this.recurringInvestments$.next(investments);
        },
        error: (err) => {
          this.error$.next('Failed to load recurring investments');
        },
      });
  }

  private calculateWalletBalance(): void {
    const transactions = this.transactions$.value;
    const balance = transactions.reduce((sum, txn) => {
      if (txn.status === 'completed') {
        return sum + txn.amount;
      }
      return sum;
    }, 0);
    this.walletBalance$.next(Math.max(0, balance));
  }

  getTransactions(userId?: string): Observable<Transaction[]> {
    if (userId) {
      return new Observable((observer) => {
        const userTransactions = this.transactions$.value.filter(
          (t) => t.userId === userId,
        );
        observer.next(userTransactions);
        observer.complete();
      });
    }
    return this.transactions$.asObservable();
  }

  addTransaction(transaction: Transaction): Observable<Transaction> {
    return new Observable((observer) => {
      const newTransaction = {
        ...transaction,
        id: Date.now().toString(),
        date: new Date(),
      };
      const current = this.transactions$.value;
      this.transactions$.next([newTransaction, ...current]);
      this.calculateWalletBalance();
      observer.next(newTransaction);
      observer.complete();
    }).pipe(delay(500));
  }

  updateTransaction(
    id: string,
    updates: Partial<Transaction>,
  ): Observable<Transaction | null> {
    return new Observable((observer) => {
      const current = this.transactions$.value;
      const transaction = current.find((t) => t.id === id);

      if (transaction) {
        const updated = { ...transaction, ...updates };
        const index = current.indexOf(transaction);
        current[index] = updated;
        this.transactions$.next([...current]);
        this.calculateWalletBalance();
        observer.next(updated);
      } else {
        observer.next(null);
      }
      observer.complete();
    }).pipe(delay(300));
  }

  getOrders(userId?: string): Observable<Order[]> {
    return this.orders$.asObservable();
  }

  createOrder(order: Omit<Order, 'id' | 'created_at'>): Observable<Order> {
    return new Observable((observer) => {
      const newOrder: Order = {
        ...order,
        id: Date.now().toString(),
        created_at: new Date(),
      };
      const current = this.orders$.value;
      this.orders$.next([...current, newOrder]);
      observer.next(newOrder);
      observer.complete();
    }).pipe(delay(500));
  }

  updateOrder(id: string, updates: Partial<Order>): Observable<Order | null> {
    return new Observable((observer) => {
      const current = this.orders$.value;
      const order = current.find((o) => o.id === id);

      if (order) {
        const updated = { ...order, ...updates };
        const index = current.indexOf(order);
        current[index] = updated;
        this.orders$.next([...current]);
        observer.next(updated);
      } else {
        observer.next(null);
      }
      observer.complete();
    }).pipe(delay(300));
  }

  getRecurringInvestments(userId?: string): Observable<RecurringInvestment[]> {
    if (userId) {
      return new Observable((observer) => {
        const userInvestments = this.recurringInvestments$.value.filter(
          (r) => r.userId === userId,
        );
        observer.next(userInvestments);
        observer.complete();
      });
    }
    return this.recurringInvestments$.asObservable();
  }

  createRecurringInvestment(
    investment: Omit<RecurringInvestment, 'id' | 'lastExecutionDate'>,
  ): Observable<RecurringInvestment> {
    return new Observable((observer) => {
      const newInvestment: RecurringInvestment = {
        ...investment,
        id: Date.now().toString(),
      };
      const current = this.recurringInvestments$.value;
      this.recurringInvestments$.next([...current, newInvestment]);
      observer.next(newInvestment);
      observer.complete();
    }).pipe(delay(500));
  }

  updateRecurringInvestment(
    id: string,
    updates: Partial<RecurringInvestment>,
  ): Observable<RecurringInvestment | null> {
    return new Observable((observer) => {
      const current = this.recurringInvestments$.value;
      const investment = current.find((r) => r.id === id);

      if (investment) {
        const updated = { ...investment, ...updates };
        const index = current.indexOf(investment);
        current[index] = updated;
        this.recurringInvestments$.next([...current]);
        observer.next(updated);
      } else {
        observer.next(null);
      }
      observer.complete();
    }).pipe(delay(300));
  }

  deleteRecurringInvestment(id: string): Observable<boolean> {
    return new Observable((observer) => {
      const current = this.recurringInvestments$.value;
      const filtered = current.filter((r) => r.id !== id);
      this.recurringInvestments$.next(filtered);
      observer.next(true);
      observer.complete();
    }).pipe(delay(300));
  }

  getWalletBalance(): Observable<number> {
    return this.walletBalance$.asObservable();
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
