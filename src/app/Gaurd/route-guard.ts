import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../Services/auth-service';

declare var bootstrap: any;

export const routeGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.checkUserLoged) {
    showToast();
    router.navigate(['/login']);
    return false;
  }

  return true;
};

function showToast() {
  const toastElement = document.getElementById('authToast');
  if (toastElement) {
    const toast = new bootstrap.Toast(toastElement);
    toast.show();
  }
}
