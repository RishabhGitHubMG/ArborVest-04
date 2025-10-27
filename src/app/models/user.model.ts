export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  createdAt: Date;
  region: string;
  currency: string;
  riskProfile: 'conservative' | 'balanced' | 'growth';
  kyc_status: 'pending' | 'verified' | 'rejected';
}

export interface UserPortfolio {
  id: string;
  userId: string;
  portfolioId: string;
  portfolioName: string;
  shares: number;
  value: number;
  cost_basis: number;
  pl: number;
  pl_percentage: number;
  created_at: Date;
}

export interface Transaction {
  id: string;
  userId: string;
  type: 'deposit' | 'withdrawal' | 'investment' | 'dividend' | 'fee';
  amount: number;
  currency: string;
  description: string;
  status: 'pending' | 'completed' | 'failed';
  date: Date;
  reference_id?: string;
}

export interface Order {
  id: string;
  userId: string;
  portfolioId: string;
  amount: number;
  type: 'one-time' | 'recurring';
  status: 'pending' | 'completed' | 'failed' | 'cancelled';
  created_at: Date;
  executed_at?: Date;
  nextExecutionDate?: Date;
  frequency?: 'weekly' | 'bi-weekly' | 'monthly' | 'quarterly' | 'yearly';
}

export interface RecurringInvestment {
  id: string;
  userId: string;
  portfolioId: string;
  portfolioName: string;
  amount: number;
  frequency: 'weekly' | 'bi-weekly' | 'monthly' | 'quarterly' | 'yearly';
  status: 'active' | 'paused' | 'cancelled';
  startDate: Date;
  nextExecutionDate: Date;
  lastExecutionDate?: Date;
  totalInvested: number;
  executionCount: number;
}

export const MOCK_USER: User = {
  id: '1',
  email: 'user@example.com',
  firstName: 'John',
  lastName: 'Doe',
  createdAt: new Date('2023-01-15'),
  region: 'US',
  currency: 'USD',
  riskProfile: 'balanced',
  kyc_status: 'verified',
};

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: '1',
    userId: '1',
    type: 'deposit',
    amount: 1000,
    currency: 'USD',
    description: 'Bank transfer deposit',
    status: 'completed',
    date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    reference_id: 'TXN-001',
  },
  {
    id: '2',
    userId: '1',
    type: 'investment',
    amount: 500,
    currency: 'USD',
    description: 'Invested in Green Economy portfolio',
    status: 'completed',
    date: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
    reference_id: 'INV-001',
  },
  {
    id: '3',
    userId: '1',
    type: 'dividend',
    amount: 25.50,
    currency: 'USD',
    description: 'Dividend from portfolio',
    status: 'completed',
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    reference_id: 'DIV-001',
  },
  {
    id: '4',
    userId: '1',
    type: 'fee',
    amount: -1.75,
    currency: 'USD',
    description: 'Monthly platform fee',
    status: 'completed',
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    reference_id: 'FEE-001',
  },
];

export const MOCK_RECURRING_INVESTMENTS: RecurringInvestment[] = [
  {
    id: '1',
    userId: '1',
    portfolioId: '1',
    portfolioName: 'Green Economy',
    amount: 100,
    frequency: 'monthly',
    status: 'active',
    startDate: new Date('2024-01-15'),
    nextExecutionDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    lastExecutionDate: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000),
    totalInvested: 600,
    executionCount: 6,
  },
  {
    id: '2',
    userId: '1',
    portfolioId: '2',
    portfolioName: 'Global Tech',
    amount: 200,
    frequency: 'monthly',
    status: 'paused',
    startDate: new Date('2024-02-01'),
    nextExecutionDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
    lastExecutionDate: new Date(Date.now() - 55 * 24 * 60 * 60 * 1000),
    totalInvested: 400,
    executionCount: 2,
  },
];
