import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'signin',
        loadComponent: () =>
          import('./auth-signin/auth-signin.component').then(m => m.AuthSigninComponent),
      },
      {
        path: 'signup',
        loadComponent: () =>
          import('./auth-signup/auth-signup.component').then(m => m.AuthSignupComponent),
      },
      // Add more routes here as needed
    ],
  },
  // You can add a redirect or other paths here if needed
  { path: '**', redirectTo: 'signin' }, // Redirect unknown routes to signin
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AuthenticationRoutingModule {}
