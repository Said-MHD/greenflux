import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-report',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './report.component.html',
  styleUrls: ['./report.component.scss']
})
export default class ReportComponent {
  readonly auth = inject(AuthService);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly router = inject(Router);

  readonly info = computed(() => this.auth.roleInfo());
  // The URL comes from the fixed ROLES list, never from user input.
  readonly url = computed(() => {
    const i = this.info();
    return i ? this.sanitizer.bypassSecurityTrustResourceUrl(i.reportUrl) : null;
  });

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/auth/signin']);
  }
}
