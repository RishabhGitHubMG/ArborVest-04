import { TestBed } from '@angular/core/testing';
import { StateService } from './state.service';

describe('StateService', () => {
  let service: StateService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [StateService],
    });
    service = TestBed.inject(StateService);
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('Demo Balance', () => {
    it('should initialize with default balance', (done) => {
      service.getDemoBalance().subscribe((balance) => {
        expect(balance).toBe(10000);
        done();
      });
    });

    it('should update demo balance', (done) => {
      service.setDemoBalance(5000);
      service.getDemoBalance().subscribe((balance) => {
        expect(balance).toBe(5000);
        done();
      });
    });

    it('should add to demo balance', (done) => {
      service.setDemoBalance(1000);
      service.addToDemoBalance(500);
      service.getDemoBalance().subscribe((balance) => {
        expect(balance).toBe(1500);
        done();
      });
    });

    it('should deduct from demo balance', (done) => {
      service.setDemoBalance(1000);
      const result = service.deductFromDemoBalance(300);
      expect(result).toBe(true);
      service.getDemoBalance().subscribe((balance) => {
        expect(balance).toBe(700);
        done();
      });
    });

    it('should not allow negative balance', (done) => {
      service.setDemoBalance(500);
      const result = service.deductFromDemoBalance(600);
      expect(result).toBe(false);
      service.getDemoBalance().subscribe((balance) => {
        expect(balance).toBe(500);
        done();
      });
    });

    it('should persist balance to localStorage', (done) => {
      service.setDemoBalance(8000);
      setTimeout(() => {
        const stored = localStorage.getItem('arbor-vest-state');
        expect(stored).toBeTruthy();
        const parsed = JSON.parse(stored!);
        expect(parsed.demoBalance).toBe(8000);
        done();
      }, 100);
    });
  });

  describe('Authentication', () => {
    it('should initialize as not authenticated', (done) => {
      service.isAuthenticated().subscribe((isAuth) => {
        expect(isAuth).toBe(false);
        done();
      });
    });

    it('should set authenticated state', (done) => {
      service.setAuthenticated(true, 'user123');
      service.isAuthenticated().subscribe((isAuth) => {
        expect(isAuth).toBe(true);
        done();
      });
    });

    it('should set current user ID', (done) => {
      service.setAuthenticated(true, 'user456');
      service.getCurrentUserId().subscribe((userId) => {
        expect(userId).toBe('user456');
        done();
      });
    });

    it('should clear user ID on logout', (done) => {
      service.setAuthenticated(true, 'user789');
      service.setAuthenticated(false);
      service.getCurrentUserId().subscribe((userId) => {
        expect(userId).toBeNull();
        done();
      });
    });
  });

  describe('Portfolio State', () => {
    it('should track portfolio holdings', (done) => {
      service.addInvestment({
        portfolioId: 'portfolio-1',
        amount: 1000,
        shares: 10,
      });

      service.getPortfolioHoldingValue('portfolio-1').subscribe((value) => {
        expect(value).toBe(1000);
        done();
      });
    });

    it('should sum multiple investments in same portfolio', (done) => {
      service.addInvestment({
        portfolioId: 'portfolio-1',
        amount: 1000,
        shares: 10,
      });

      service.addInvestment({
        portfolioId: 'portfolio-1',
        amount: 500,
        shares: 5,
      });

      service.getPortfolioHoldingValue('portfolio-1').subscribe((value) => {
        expect(value).toBe(1500);
        done();
      });
    });

    it('should track shares correctly', (done) => {
      service.addInvestment({
        portfolioId: 'portfolio-2',
        amount: 1000,
        shares: 10,
      });

      service.getPortfolioHoldingShares('portfolio-2').subscribe((shares) => {
        expect(shares).toBe(10);
        done();
      });
    });

    it('should return 0 for non-existent portfolio', (done) => {
      service.getPortfolioHoldingValue('non-existent').subscribe((value) => {
        expect(value).toBe(0);
        done();
      });
    });
  });

  describe('Investment History', () => {
    it('should add investment to history', (done) => {
      service.addInvestment({
        portfolioId: 'portfolio-1',
        amount: 1000,
        shares: 10,
      });

      service.getInvestmentHistory().subscribe((history) => {
        expect(history.length).toBe(1);
        expect(history[0].portfolioId).toBe('portfolio-1');
        done();
      });
    });

    it('should retrieve investments for specific portfolio', (done) => {
      service.addInvestment({
        portfolioId: 'portfolio-1',
        amount: 1000,
        shares: 10,
      });

      service.addInvestment({
        portfolioId: 'portfolio-2',
        amount: 500,
        shares: 5,
      });

      service.getInvestmentsForPortfolio('portfolio-1').subscribe((investments) => {
        expect(investments.length).toBe(1);
        expect(investments[0].portfolioId).toBe('portfolio-1');
        done();
      });
    });

    it('should calculate total invested amount', (done) => {
      service.addInvestment({
        portfolioId: 'portfolio-1',
        amount: 1000,
        shares: 10,
      });

      service.addInvestment({
        portfolioId: 'portfolio-2',
        amount: 500,
        shares: 5,
      });

      service.getTotalInvestedAmount().subscribe((total) => {
        expect(total).toBe(1500);
        done();
      });
    });
  });

  describe('Transaction History', () => {
    it('should add transaction', (done) => {
      service.addTransaction({
        type: 'investment',
        amount: 500,
        description: 'Investment in Green Economy',
      });

      service.getTransactionHistory().subscribe((history) => {
        expect(history.length).toBe(1);
        expect(history[0].type).toBe('investment');
        done();
      });
    });

    it('should persist transactions to localStorage', (done) => {
      service.addTransaction({
        type: 'deposit',
        amount: 1000,
        description: 'Bank deposit',
      });

      setTimeout(() => {
        const stored = localStorage.getItem('arbor-vest-state');
        expect(stored).toBeTruthy();
        const parsed = JSON.parse(stored!);
        expect(parsed.transactionHistory.length).toBe(1);
        done();
      }, 100);
    });
  });

  describe('State Reset', () => {
    it('should reset all state', (done) => {
      service.setDemoBalance(5000);
      service.setAuthenticated(true, 'user123');
      service.addInvestment({
        portfolioId: 'portfolio-1',
        amount: 1000,
        shares: 10,
      });

      service.resetDemoState();

      service.getDemoBalance().subscribe((balance) => {
        expect(balance).toBe(10000);
      });

      service.getInvestmentHistory().subscribe((history) => {
        expect(history.length).toBe(0);
      });

      service.getPortfolioState().subscribe((state) => {
        expect(state.size).toBe(0);
        done();
      });
    });

    it('should clear localStorage on reset', (done) => {
      service.setDemoBalance(5000);
      service.resetDemoState();

      setTimeout(() => {
        const stored = localStorage.getItem('arbor-vest-state');
        expect(stored).toBeNull();
        done();
      }, 100);
    });
  });
});
