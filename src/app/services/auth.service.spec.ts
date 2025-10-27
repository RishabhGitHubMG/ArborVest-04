import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [AuthService],
    });
    service = TestBed.inject(AuthService);
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('login', () => {
    it('should login with valid credentials', (done) => {
      const credentials = {
        email: 'test@example.com',
        password: 'password123',
      };

      service.login(credentials).subscribe(
        (result) => {
          expect(result.user).toBeDefined();
          expect(result.token).toBeDefined();
          expect(result.user.email).toBe(credentials.email);
          done();
        },
        (error) => {
          fail('Should not have errored');
        },
      );
    });

    it('should reject invalid email', (done) => {
      const credentials = {
        email: 'invalid-email',
        password: 'password123',
      };

      service.login(credentials).subscribe(
        () => {
          fail('Should have rejected invalid email');
        },
        (error) => {
          expect(error.message).toContain('Invalid email');
          done();
        },
      );
    });

    it('should reject short password', (done) => {
      const credentials = {
        email: 'test@example.com',
        password: 'short',
      };

      service.login(credentials).subscribe(
        () => {
          fail('Should have rejected short password');
        },
        (error) => {
          expect(error.message).toContain('Password must be at least 6 characters');
          done();
        },
      );
    });

    it('should set authenticated status after login', (done) => {
      const credentials = {
        email: 'test@example.com',
        password: 'password123',
      };

      service.login(credentials).subscribe(() => {
        service.isAuthenticated().subscribe((isAuth) => {
          expect(isAuth).toBe(true);
          done();
        });
      });
    });

    it('should save token to localStorage', (done) => {
      const credentials = {
        email: 'test@example.com',
        password: 'password123',
      };

      service.login(credentials).subscribe(() => {
        const token = localStorage.getItem('auth_token');
        expect(token).toBeTruthy();
        done();
      });
    });
  });

  describe('signup', () => {
    it('should signup with valid data', (done) => {
      const data = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        password: 'password123',
      };

      service.signup(data).subscribe(
        (result) => {
          expect(result.user).toBeDefined();
          expect(result.token).toBeDefined();
          expect(result.user.firstName).toBe(data.firstName);
          expect(result.user.lastName).toBe(data.lastName);
          done();
        },
        (error) => {
          fail('Should not have errored');
        },
      );
    });

    it('should reject invalid email during signup', (done) => {
      const data = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'invalid-email',
        password: 'password123',
      };

      service.signup(data).subscribe(
        () => {
          fail('Should have rejected invalid email');
        },
        (error) => {
          expect(error.message).toContain('Invalid email');
          done();
        },
      );
    });

    it('should reject missing first name', (done) => {
      const data = {
        firstName: '',
        lastName: 'Doe',
        email: 'john@example.com',
        password: 'password123',
      };

      service.signup(data).subscribe(
        () => {
          fail('Should have rejected empty first name');
        },
        (error) => {
          expect(error.message).toContain('First name is required');
          done();
        },
      );
    });

    it('should reject missing last name', (done) => {
      const data = {
        firstName: 'John',
        lastName: '',
        email: 'john@example.com',
        password: 'password123',
      };

      service.signup(data).subscribe(
        () => {
          fail('Should have rejected empty last name');
        },
        (error) => {
          expect(error.message).toContain('Last name is required');
          done();
        },
      );
    });

    it('should set KYC status to pending on signup', (done) => {
      const data = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        password: 'password123',
      };

      service.signup(data).subscribe(
        (result) => {
          expect(result.user.kyc_status).toBe('pending');
          done();
        },
        (error) => {
          fail('Should not have errored');
        },
      );
    });
  });

  describe('logout', () => {
    it('should logout and clear auth state', (done) => {
      const credentials = {
        email: 'test@example.com',
        password: 'password123',
      };

      service.login(credentials).subscribe(() => {
        service.logout().subscribe(() => {
          service.isAuthenticated().subscribe((isAuth) => {
            expect(isAuth).toBe(false);
            done();
          });
        });
      });
    });

    it('should clear localStorage on logout', (done) => {
      const credentials = {
        email: 'test@example.com',
        password: 'password123',
      };

      service.login(credentials).subscribe(() => {
        service.logout().subscribe(() => {
          const token = localStorage.getItem('auth_token');
          expect(token).toBeNull();
          done();
        });
      });
    });
  });

  describe('getCurrentUser', () => {
    it('should return current user after login', (done) => {
      const credentials = {
        email: 'test@example.com',
        password: 'password123',
      };

      service.login(credentials).subscribe(() => {
        service.getCurrentUser().subscribe((user) => {
          expect(user).toBeDefined();
          expect(user?.email).toBe(credentials.email);
          done();
        });
      });
    });

    it('should return null when not logged in', (done) => {
      service.getCurrentUser().subscribe((user) => {
        expect(user).toBeNull();
        done();
      });
    });
  });

  describe('getAccessToken', () => {
    it('should return access token after login', (done) => {
      const credentials = {
        email: 'test@example.com',
        password: 'password123',
      };

      service.login(credentials).subscribe(() => {
        const token = service.getAccessToken();
        expect(token).toBeTruthy();
        expect(token?.startsWith('token_')).toBe(true);
        done();
      });
    });

    it('should return null when not logged in', () => {
      const token = service.getAccessToken();
      expect(token).toBeNull();
    });
  });

  describe('error handling', () => {
    it('should expose error observable', (done) => {
      service.getError().subscribe((error) => {
        expect(typeof error).toBe('object');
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
});
