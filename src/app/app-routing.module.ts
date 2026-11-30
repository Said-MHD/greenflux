import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AdminComponent } from './theme/layout/admin/admin.component';
import { GuestComponent } from './theme/layout/guest/guest.component';
import { authGuard } from './core/auth.guard';

const routes: Routes = [
  {
    path: '',
    component: AdminComponent,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'dashboard', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', title: 'Green Flux', loadComponent: () => import('./greenflux/home/home.component') },
      { path: 'report', title: 'My report · Green Flux', canActivate: [authGuard], loadComponent: () => import('./greenflux/report/report.component') }
    ]
  },
  {
    path: '',
    component: GuestComponent,
    children: [
      {
        path: 'auth',
        loadChildren: () => import('./demo/pages/authentication/authentication.module').then((m) => m.AuthenticationModule)
      }
    ]
  },
  { path: '**', redirectTo: 'home' }
];

@NgModule({
  // Hash URLs (#/report): work on GitHub Pages without any server rewrite rule.
  imports: [RouterModule.forRoot(routes, { useHash: true })],
  exports: [RouterModule]
})
export class AppRoutingModule {}
