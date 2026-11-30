import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService, DEMO_ACCOUNTS } from '../../../../core/auth.service';

@Component({
  selector: 'app-auth-signin',
  standalone: true,
  imports: [NgIf, NgFor, FormsModule, RouterModule],
  templateUrl: './auth-signin.component.html',
  styleUrls: ['./auth-signin.component.scss']
})
export class AuthSigninComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  username = '';
  password = '';
  errorMessage = '';
  readonly demo = DEMO_ACCOUNTS;

  fill(account: { username: string; password: string }): void {
    this.username = account.username;
    this.password = account.password;
    this.errorMessage = '';
  }

  login(): void {
    if (!this.username.trim() || !this.password) {
      this.errorMessage = 'Enter your e-mail and password.';
      return;
    }
    if (!this.auth.login(this.username, this.password)) {
      this.errorMessage = 'Invalid e-mail or password.';
      return;
    }
    const next = this.route.snapshot.queryParamMap.get('next');
    this.router.navigateByUrl(next && next.startsWith('/') && !next.startsWith('//') ? next : '/report');
  }
}
