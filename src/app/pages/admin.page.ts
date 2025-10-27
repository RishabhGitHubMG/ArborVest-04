import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminService, AdminDashboard, AdminUser, AdminAction } from '../services/admin.service';
import { AuthService } from '../services/auth.service';
import { HeaderComponent } from '../components/header';
import { FooterComponent } from '../components/footer';
import { ButtonComponent } from '../components/button';
import { CardComponent } from '../components/card';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-admin-page',
  standalone: true,
  imports: [CommonModule, FormsModule, HeaderComponent, FooterComponent, ButtonComponent, CardComponent],
  template: `
    <app-header></app-header>
    <main class="min-h-screen bg-surface">
      <div class="max-w-7xl mx-auto px-4 py-12">
        <!-- Header -->
        <div class="mb-8">
          <h1 class="text-3xl font-bold text-ink mb-2">Admin Console</h1>
          <p class="text-muted">Manage users, portfolios, and platform operations</p>
        </div>

        <!-- Tab Navigation -->
        <div class="flex gap-4 mb-8 border-b border-ink/10">
          <button (click)="activeTab = 'dashboard'" 
            [class.text-primary]="activeTab === 'dashboard'"
            [class.border-b-2]="activeTab === 'dashboard'"
            [class.border-primary]="activeTab === 'dashboard'"
            [class.text-muted]="activeTab !== 'dashboard'"
            class="pb-3 font-medium transition"
            aria-label="Dashboard tab">
            Dashboard
          </button>
          <button (click)="activeTab = 'users'" 
            [class.text-primary]="activeTab === 'users'"
            [class.border-b-2]="activeTab === 'users'"
            [class.border-primary]="activeTab === 'users'"
            [class.text-muted]="activeTab !== 'users'"
            class="pb-3 font-medium transition"
            aria-label="Users tab">
            Users
          </button>
          <button (click)="activeTab = 'actions'" 
            [class.text-primary]="activeTab === 'actions'"
            [class.border-b-2]="activeTab === 'actions'"
            [class.border-primary]="activeTab === 'actions'"
            [class.text-muted]="activeTab !== 'actions'"
            class="pb-3 font-medium transition"
            aria-label="Activity tab">
            Activity
          </button>
        </div>

        <!-- Dashboard Tab -->
        <div *ngIf="activeTab === 'dashboard'" class="space-y-6">
          <!-- Key Metrics -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div class="bg-surface-secondary rounded-lg p-6">
              <p class="text-sm text-muted mb-2">Total Users</p>
              <p class="text-3xl font-bold text-ink">{{ dashboard?.totalUsers | number }}</p>
              <p class="text-xs text-success mt-2">↑ {{ dashboard?.monthlyNewUsers }} this month</p>
            </div>
            <div class="bg-surface-secondary rounded-lg p-6">
              <p class="text-sm text-muted mb-2">Total AUM</p>
              <p class="text-3xl font-bold text-ink">\${{ (dashboard?.totalAUM || 0) | number: '1.0-0' }}</p>
              <p class="text-xs text-success mt-2">↑ Growing steadily</p>
            </div>
            <div class="bg-surface-secondary rounded-lg p-6">
              <p class="text-sm text-muted mb-2">Active Investors</p>
              <p class="text-3xl font-bold text-ink">{{ dashboard?.activeInvestors | number }}</p>
              <p class="text-xs text-muted mt-2">{{ ((dashboard?.activeInvestors || 0) / (dashboard?.totalUsers || 1) * 100) | number: '1.0-0' }}% active</p>
            </div>
            <div class="bg-surface-secondary rounded-lg p-6">
              <p class="text-sm text-muted mb-2">Platform Fees</p>
              <p class="text-3xl font-bold text-ink">\${{ (dashboard?.platformFees || 0) | number: '1.0-0' }}</p>
              <p class="text-xs text-success mt-2">Monthly revenue</p>
            </div>
          </div>

          <!-- Pending Actions -->
          <div class="bg-warning/10 border border-warning rounded-lg p-6">
            <h3 class="text-lg font-semibold text-ink mb-2">Pending KYC Verification</h3>
            <p class="text-2xl font-bold text-warning">{{ dashboard?.pendingKYC }} users</p>
            <p class="text-sm text-muted mt-2">Users awaiting identity verification</p>
            <button (click)="activeTab = 'users'" class="mt-4 text-primary hover:underline text-sm font-medium">
              Review users →
            </button>
          </div>
        </div>

        <!-- Users Tab -->
        <div *ngIf="activeTab === 'users'" class="space-y-6">
          <!-- Search and Filter -->
          <div class="flex gap-4 flex-col sm:flex-row">
            <input
              type="text"
              [(ngModel)]="searchQuery"
              (ngModelChange)="onSearchUsers()"
              placeholder="Search by email or name..."
              class="flex-1 px-4 py-2 border border-ink/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-ink"
              aria-label="Search users"
            />
            <select [(ngModel)]="filterStatus" (ngModelChange)="onFilterUsers()" 
              class="px-4 py-2 border border-ink/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-ink"
              aria-label="Filter by status">
              <option value="">All Statuses</option>
              <option value="active">Active</option>
              <option value="suspended">Suspended</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          <!-- Users Table -->
          <div class="overflow-x-auto bg-surface-secondary rounded-lg">
            <table class="w-full text-sm">
              <thead class="bg-surface border-b border-ink/10">
                <tr>
                  <th class="px-6 py-3 text-left text-xs font-semibold text-muted">Name</th>
                  <th class="px-6 py-3 text-left text-xs font-semibold text-muted">Email</th>
                  <th class="px-6 py-3 text-left text-xs font-semibold text-muted">Status</th>
                  <th class="px-6 py-3 text-left text-xs font-semibold text-muted">KYC</th>
                  <th class="px-6 py-3 text-left text-xs font-semibold text-muted">Invested</th>
                  <th class="px-6 py-3 text-left text-xs font-semibold text-muted">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-ink/10">
                <tr *ngFor="let user of filteredUsers" class="hover:bg-surface transition">
                  <td class="px-6 py-4 text-ink">{{ user.firstName }} {{ user.lastName }}</td>
                  <td class="px-6 py-4 text-muted">{{ user.email }}</td>
                  <td class="px-6 py-4">
                    <span [ngClass]="getStatusBadgeClass(user.status)" class="px-2 py-1 rounded text-xs font-medium">
                      {{ user.status || 'active' }}
                    </span>
                  </td>
                  <td class="px-6 py-4">
                    <span [ngClass]="getKYCBadgeClass(user.kyc_status)" class="px-2 py-1 rounded text-xs font-medium">
                      {{ user.kyc_status }}
                    </span>
                  </td>
                  <td class="px-6 py-4 text-ink">\${{ user.totalInvested | number: '1.0-0' }}</td>
                  <td class="px-6 py-4">
                    <div class="flex gap-2">
                      <button (click)="verifyUser(user.id)" 
                        *ngIf="user.kyc_status !== 'verified'"
                        class="text-xs text-primary hover:underline font-medium"
                        aria-label="Verify user">
                        Verify
                      </button>
                      <button (click)="suspendUser(user.id)" 
                        *ngIf="user.status !== 'suspended'"
                        class="text-xs text-danger hover:underline font-medium"
                        aria-label="Suspend user">
                        Suspend
                      </button>
                      <button (click)="activateUser(user.id)" 
                        *ngIf="user.status === 'suspended'"
                        class="text-xs text-success hover:underline font-medium"
                        aria-label="Activate user">
                        Activate
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Activity Tab -->
        <div *ngIf="activeTab === 'actions'" class="space-y-4">
          <!-- Activity Timeline -->
          <div class="space-y-4">
            <div *ngFor="let action of recentActions" class="bg-surface-secondary rounded-lg p-4 border-l-4" 
              [ngClass]="getActionBorderClass(action.type)">
              <div class="flex items-start justify-between">
                <div class="flex-1">
                  <p class="text-sm font-semibold text-ink">{{ getActionLabel(action.type) }}</p>
                  <p class="text-sm text-muted mt-1">{{ action.description }}</p>
                  <p class="text-xs text-muted mt-2">{{ action.timestamp | date: 'short' }}</p>
                </div>
                <span class="text-xs text-muted">{{ action.id }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
    <app-footer></app-footer>
  `,
})
export class AdminPage implements OnInit, OnDestroy {
  activeTab: 'dashboard' | 'users' | 'actions' = 'dashboard';
  dashboard: AdminDashboard | null = null;
  users: AdminUser[] = [];
  filteredUsers: AdminUser[] = [];
  recentActions: AdminAction[] = [];
  searchQuery = '';
  filterStatus = '';
  isLoading = false;

  private destroy$ = new Subject<void>();
  private adminService = inject(AdminService);
  private authService = inject(AuthService);

  ngOnInit(): void {
    this.checkAdminAccess();
    this.loadDashboard();
    this.loadUsers();
    this.loadActions();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private checkAdminAccess(): void {
    this.authService.getCurrentUser()
      .pipe(takeUntil(this.destroy$))
      .subscribe((user) => {
        if (!user) {
          return;
        }
      });
  }

  private loadDashboard(): void {
    this.adminService.getDashboard()
      .pipe(takeUntil(this.destroy$))
      .subscribe((dashboard) => {
        this.dashboard = dashboard;
      });
  }

  private loadUsers(): void {
    this.adminService.getUsers()
      .pipe(takeUntil(this.destroy$))
      .subscribe((users) => {
        this.users = users;
        this.filteredUsers = users;
      });
  }

  private loadActions(): void {
    this.adminService.getActions()
      .pipe(takeUntil(this.destroy$))
      .subscribe((actions) => {
        this.recentActions = actions.slice(0, 10);
      });
  }

  onSearchUsers(): void {
    if (!this.searchQuery) {
      this.filteredUsers = this.users;
      return;
    }

    this.adminService.searchUsers(this.searchQuery)
      .pipe(takeUntil(this.destroy$))
      .subscribe((results) => {
        this.filteredUsers = results;
      });
  }

  onFilterUsers(): void {
    if (!this.filterStatus) {
      this.filteredUsers = this.users;
      return;
    }

    this.filteredUsers = this.users.filter((u) => u.status === this.filterStatus);
  }

  verifyUser(id: string): void {
    this.adminService.verifyUser(id)
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        this.loadUsers();
        this.adminService.addAction({
          type: 'user_verified',
          description: `User ${id} verified`,
          userId: id,
        }).pipe(takeUntil(this.destroy$)).subscribe(() => {
          this.loadActions();
        });
      });
  }

  suspendUser(id: string): void {
    if (confirm('Are you sure you want to suspend this user?')) {
      this.adminService.suspendUser(id)
        .pipe(takeUntil(this.destroy$))
        .subscribe(() => {
          this.loadUsers();
        });
    }
  }

  activateUser(id: string): void {
    this.adminService.activateUser(id)
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        this.loadUsers();
      });
  }

  getStatusBadgeClass(status?: string): string {
    switch (status) {
      case 'active':
        return 'bg-success/20 text-success';
      case 'suspended':
        return 'bg-danger/20 text-danger';
      case 'inactive':
        return 'bg-muted/20 text-muted';
      default:
        return 'bg-info/20 text-info';
    }
  }

  getKYCBadgeClass(status: string): string {
    switch (status) {
      case 'verified':
        return 'bg-success/20 text-success';
      case 'pending':
        return 'bg-warning/20 text-warning';
      case 'rejected':
        return 'bg-danger/20 text-danger';
      default:
        return 'bg-muted/20 text-muted';
    }
  }

  getActionBorderClass(type: string): string {
    switch (type) {
      case 'user_verified':
        return 'border-success';
      case 'user_suspended':
        return 'border-danger';
      case 'investment':
        return 'border-primary';
      case 'portfolio_created':
        return 'border-accent';
      default:
        return 'border-muted';
    }
  }

  getActionLabel(type: string): string {
    switch (type) {
      case 'user_verified':
        return 'User Verified';
      case 'user_suspended':
        return 'User Suspended';
      case 'investment':
        return 'Investment';
      case 'portfolio_created':
        return 'Portfolio Created';
      case 'system':
        return 'System Event';
      default:
        return 'Action';
    }
  }
}
