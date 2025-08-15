import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuardGuard: CanActivateFn = () => {
  const router = inject(Router);
  const platformId = inject(PLATFORM_ID);
  if (!isPlatformBrowser(platformId)) {
    return false;
  }
  const isLogged = localStorage.getItem('isLoggedIn') === 'true';

  if (!isLogged) {
    // console.log('is not logged in');
    router.navigate(['/sign-in']);
  }

  return isLogged;
};
