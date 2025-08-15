import { Routes } from '@angular/router';
import { MainComponent } from './layouts/main/main.component';
import { SignInComponent } from './layouts/sign-in/sign-in.component';
import { authGuardGuard } from './guards/auth-guard.guard';
import { ProfilePageComponent } from './layouts/profile-page/profile-page.component';

export const routes: Routes = [
  {
    path: '',
    component: MainComponent,
    canActivate: [authGuardGuard],
  },
  {
    path: 'sign-in',
    component: SignInComponent,
  },
  {
    path: 'profile',
    component: ProfilePageComponent,
  },
];
