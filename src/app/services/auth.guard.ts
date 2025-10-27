import { Injectable, inject } from '@angular/core';
import {
  CanActivateFn,
  CanDeactivateFn,
  Router,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
} from '@angular/router';
import { Observable, firstValueFrom } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root',
})
export class AuthGuardService {
  private authService = inject(AuthService);
  private router = inject(Router);

  canActivate(
    _route: ActivatedRouteSnapshot,
    _state: RouterStateSnapshot,
  ): Observable<boolean> | boolean {
    return this.authService.isAuthenticated();
  }

  canDeactivate(_component: any): boolean {
    return true;
  }
}

export const authGuard: CanActivateFn = async (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot,
) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  try {
    const isAuthenticated = await firstValueFrom(
      authService.isAuthenticated(),
    );

    if (isAuthenticated) {
      return true;
    }

    router.navigate(['/auth'], {
      queryParams: { returnUrl: state.url },
    });
    return false;
  } catch (error) {
    router.navigate(['/auth']);
    return false;
  }
};

export const guestGuard: CanActivateFn = async (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot,
) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  try {
    const isAuthenticated = await firstValueFrom(
      authService.isAuthenticated(),
    );

    if (!isAuthenticated) {
      return true;
    }

    router.navigate(['/dashboard']);
    return false;
  } catch (error) {
    return true;
  }
};
