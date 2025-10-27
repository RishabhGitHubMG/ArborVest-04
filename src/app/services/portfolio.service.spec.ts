import { TestBed } from '@angular/core/testing';
import { PortfolioService } from './portfolio.service';
import { Portfolio } from '../models/portfolio.model';

describe('PortfolioService', () => {
  let service: PortfolioService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PortfolioService],
    });
    service = TestBed.inject(PortfolioService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getPortfolios', () => {
    it('should return a list of portfolios', (done) => {
      service.getPortfolios().subscribe((portfolios) => {
        expect(portfolios).toBeDefined();
        expect(portfolios.length).toBeGreaterThan(0);
        done();
      });
    });

    it('should contain Green Economy portfolio', (done) => {
      service.getPortfolios().subscribe((portfolios) => {
        const greenEconomy = portfolios.find((p) => p.slug === 'green-economy');
        expect(greenEconomy).toBeDefined();
        expect(greenEconomy?.name).toBe('Green Economy');
        done();
      });
    });
  });

  describe('getPortfolioBySlug', () => {
    it('should return portfolio by slug', (done) => {
      service.getPortfolioBySlug('green-economy').subscribe((portfolio) => {
        expect(portfolio).toBeDefined();
        expect(portfolio?.slug).toBe('green-economy');
        done();
      });
    });

    it('should return undefined for non-existent slug', (done) => {
      service.getPortfolioBySlug('non-existent').subscribe((portfolio) => {
        expect(portfolio).toBeUndefined();
        done();
      });
    });
  });

  describe('getPortfolioById', () => {
    it('should return portfolio by id', (done) => {
      service.getPortfolioById('1').subscribe((portfolio) => {
        expect(portfolio).toBeDefined();
        expect(portfolio?.id).toBe('1');
        done();
      });
    });

    it('should return undefined for non-existent id', (done) => {
      service.getPortfolioById('999').subscribe((portfolio) => {
        expect(portfolio).toBeUndefined();
        done();
      });
    });
  });

  describe('selectPortfolio', () => {
    it('should set selected portfolio', (done) => {
      service.getPortfolios().subscribe((portfolios) => {
        const portfolio = portfolios[0];
        service.selectPortfolio(portfolio);

        service.getSelectedPortfolio().subscribe((selected) => {
          expect(selected).toBe(portfolio);
          done();
        });
      });
    });
  });

  describe('clearSelectedPortfolio', () => {
    it('should clear selected portfolio', (done) => {
      service.getPortfolios().subscribe((portfolios) => {
        const portfolio = portfolios[0];
        service.selectPortfolio(portfolio);
        service.clearSelectedPortfolio();

        service.getSelectedPortfolio().subscribe((selected) => {
          expect(selected).toBeNull();
          done();
        });
      });
    });
  });

  describe('searchPortfolios', () => {
    it('should search portfolios by name', (done) => {
      service.searchPortfolios('Green').subscribe((results) => {
        expect(results.length).toBeGreaterThan(0);
        expect(results[0].name).toContain('Green');
        done();
      });
    });

    it('should return empty array for no matches', (done) => {
      service.searchPortfolios('NonExistent123').subscribe((results) => {
        expect(results.length).toBe(0);
        done();
      });
    });
  });

  describe('getPortfoliosByRiskLevel', () => {
    it('should filter portfolios by risk level', (done) => {
      service.getPortfoliosByRiskLevel('growth').subscribe((results) => {
        expect(results.length).toBeGreaterThan(0);
        results.forEach((portfolio) => {
          expect(portfolio.riskLevel).toBe('growth');
        });
        done();
      });
    });

    it('should return balanced portfolios', (done) => {
      service.getPortfoliosByRiskLevel('balanced').subscribe((results) => {
        expect(results.length).toBeGreaterThan(0);
        results.forEach((portfolio) => {
          expect(portfolio.riskLevel).toBe('balanced');
        });
        done();
      });
    });
  });

  describe('error handling', () => {
    it('should have error observable', (done) => {
      service.getError().subscribe((error) => {
        expect(error).toBeDefined();
        done();
      });
    });

    it('should clear error', (done) => {
      service.clearError();
      service.getError().subscribe((error) => {
        expect(error).toBeNull();
        done();
      });
    });
  });

  describe('loading state', () => {
    it('should have loading observable', (done) => {
      service.getLoading().subscribe((loading) => {
        expect(typeof loading).toBe('boolean');
        done();
      });
    });
  });
});
