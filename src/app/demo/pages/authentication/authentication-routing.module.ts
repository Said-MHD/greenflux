import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { guestGuard } from '../../../core/auth.guard';

const routes: Routes = [
  {
    path: 'signin',
    canActivate: [guestGuard],
    loadComponent: () => import('./auth-signin/auth-signin.component').then((m) => m.AuthSigninComponent)
  },
  { path: '**', redirectTo: 'signin' }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthenticationRoutingModule {}
