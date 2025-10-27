import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { User } from '../models/user.model';

export interface AdminDashboard {
  totalUsers: number;
  totalInvestments: number;
  totalAUM: number;
  averagePortfolioSize: number;
  activeInvestors: number;
  pendingKYC: number;
  monthlyNewUsers: number;
  platformFees: number;
}

export interface AdminUser extends User {
  totalInvested?: number;
  numberOfPortfolios?: number;
  lastLogin?: Date;
  status?: 'active' | 'inactive' | 'suspended';
}

export interface AdminAction {
  id: string;
  type: 'user_verified' | 'user_suspended' | 'portfolio_created' | 'investment' | 'system';
  description: string;
  timestamp: Date;
  userId?: string;
}

@Injectable({
  providedIn: 'root',
})
export class AdminService {
  private dashboard$ = new BehaviorSubject<AdminDashboard>({
    totalUsers: 1250,
    totalInvestments: 450000,
    totalAUM: 2500000,
    averagePortfolioSize: 5560,
    activeInvestors: 890,
    pendingKYC: 45,
    monthlyNewUsers: 120,
    platformFees: 18750,
  });

  private users$ = new BehaviorSubject<AdminUser[]>([
    {
      id: '1',
      email: 'user1@example.com',
      firstName: 'John',
      lastName: 'Doe',
      createdAt: new Date('2024-01-15'),
      region: 'US',
      currency: 'USD',
      riskProfile: 'balanced',
      kyc_status: 'verified',
      totalInvested: 12500,
      numberOfPortfolios: 2,
      lastLogin: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      status: 'active',
    },
    {
      id: '2',
      email: 'user2@example.com',
      firstName: 'Jane',
      lastName: 'Smith',
      createdAt: new Date('2024-02-20'),
      region: 'US',
      currency: 'USD',
      riskProfile: 'growth',
      kyc_status: 'pending',
      totalInvested: 5000,
      numberOfPortfolios: 1,
      lastLogin: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      status: 'active',
    },
  ]);

  private actions$ = new BehaviorSubject<AdminAction[]>([
    {
      id: '1',
      type: 'user_verified',
      description: 'User john.doe@example.com verified',
      timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
      userId: '1',
    },
    {
      id: '2',
      type: 'investment',
      description: 'User invested $500 in Green Economy portfolio',
      timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
      userId: '1',
    },
    {
      id: '3',
      type: 'user_verified',
      description: 'User jane.smith@example.com created account',
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
      userId: '2',
    },
  ]);

  private loading$ = new BehaviorSubject<boolean>(false);
  private error$ = new BehaviorSubject<string | null>(null);

  getDashboard(): Observable<AdminDashboard> {
    return this.dashboard$.asObservable();
  }

  getUsers(): Observable<AdminUser[]> {
    return this.users$.asObservable();
  }

  getUserById(id: string): Observable<AdminUser | undefined> {
    return new Observable((observer) => {
      const user = this.users$.value.find((u) => u.id === id);
      observer.next(user);
      observer.complete();
    });
  }

  searchUsers(query: string): Observable<AdminUser[]> {
    const lowerQuery = query.toLowerCase();
    const filtered = this.users$.value.filter(
      (u) =>
        u.email.toLowerCase().includes(lowerQuery) ||
        `${u.firstName} ${u.lastName}`.toLowerCase().includes(lowerQuery),
    );
    return of(filtered).pipe(delay(300));
  }

  updateUser(id: string, updates: Partial<AdminUser>): Observable<AdminUser | null> {
    return new Observable((observer) => {
      const users = this.users$.value;
      const user = users.find((u) => u.id === id);

      if (user) {
        const updated = { ...user, ...updates };
        const index = users.indexOf(user);
        users[index] = updated;
        this.users$.next([...users]);
        observer.next(updated);
      } else {
        observer.next(null);
      }
      observer.complete();
    }).pipe(delay(500));
  }

  verifyUser(id: string): Observable<boolean> {
    return this.updateUser(id, { kyc_status: 'verified' }).pipe(
      delay(500),
    ) as Observable<any>;
  }

  suspendUser(id: string): Observable<boolean> {
    return this.updateUser(id, { status: 'suspended' }).pipe(
      delay(500),
    ) as Observable<any>;
  }

  activateUser(id: string): Observable<boolean> {
    return this.updateUser(id, { status: 'active' }).pipe(
      delay(500),
    ) as Observable<any>;
  }

  deleteUser(id: string): Observable<boolean> {
    return new Observable((observer) => {
      const users = this.users$.value;
      const filtered = users.filter((u) => u.id !== id);
      this.users$.next(filtered);
      observer.next(true);
      observer.complete();
    }).pipe(delay(500));
  }

  getActions(userId?: string): Observable<AdminAction[]> {
    if (userId) {
      const filtered = this.actions$.value.filter((a) => a.userId === userId);
      return of(filtered);
    }
    return this.actions$.asObservable();
  }

  addAction(action: Omit<AdminAction, 'id' | 'timestamp'>): Observable<AdminAction> {
    return new Observable((observer) => {
      const newAction: AdminAction = {
        ...action,
        id: Date.now().toString(),
        timestamp: new Date(),
      };
      const current = this.actions$.value;
      this.actions$.next([newAction, ...current]);
      observer.next(newAction);
      observer.complete();
    }).pipe(delay(300));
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

  getUserStatistics(): Observable<{
    byStatus: { [key: string]: number };
    byRiskProfile: { [key: string]: number };
    byRegion: { [key: string]: number };
  }> {
    const users = this.users$.value;
    const byStatus: { [key: string]: number } = {};
    const byRiskProfile: { [key: string]: number } = {};
    const byRegion: { [key: string]: number } = {};

    users.forEach((u) => {
      byStatus[u.status || 'active'] = (byStatus[u.status || 'active'] || 0) + 1;
      byRiskProfile[u.riskProfile] = (byRiskProfile[u.riskProfile] || 0) + 1;
      byRegion[u.region] = (byRegion[u.region] || 0) + 1;
    });

    return of({ byStatus, byRiskProfile, byRegion }).pipe(delay(300));
  }
}
