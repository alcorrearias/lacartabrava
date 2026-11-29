import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { SupabaseService } from '../supabase/supabase.service';

/**
 * Protects private routes when Supabase is configured.
 * If Supabase is not configured yet, allows browsing the demo template page seamlessly.
 */
export const authGuard: CanActivateFn = (_route, state) => {
  const supabase = inject(SupabaseService);
  const router = inject(Router);

  if (!supabase.isConfigured()) {
    return true;
  }

  if (supabase.isAuthenticated()) {
    return true;
  }

  return router.createUrlTree(['/login'], {
    queryParams: { returnUrl: state.url },
  });
};

/**
 * Redirects already-authenticated users away from login/register pages.
 */
export const guestGuard: CanActivateFn = () => {
  const supabase = inject(SupabaseService);
  const router = inject(Router);

  if (supabase.isConfigured() && supabase.isAuthenticated()) {
    return router.createUrlTree(['/my-account']);
  }

  return true;
};
