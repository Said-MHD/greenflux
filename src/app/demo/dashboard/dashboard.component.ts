import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router'; // Import Router for navigation
import { DomSanitizer, SafeUrl } from '@angular/platform-browser'; // Import for URL sanitization
import { CommonModule } from '@angular/common'; // Import CommonModule for *ngIf

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],  // Ensure CommonModule is imported here
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  userRole: string | null = null;
  powerBiUrl: SafeUrl | null = null; // Power BI URL
  isLoggedIn: boolean = false; // To track if the user is logged in

  constructor(private sanitizer: DomSanitizer, private router: Router) {}

  ngOnInit() {
    // Get the user's details from localStorage
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    if (user?.role) {
      this.userRole = user?.role; // Get role from the stored user object
      this.isLoggedIn = true; // Set the user as logged in
    } else {
      this.isLoggedIn = false; // If no user is found in localStorage, the user is not logged in
    }

    // Set Power BI URL based on the user role
    if (this.isLoggedIn) {
      if (this.userRole === 'Maintenance Manager') {
        this.powerBiUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
          'https://app.powerbi.com/reportEmbed?reportId=9225c6c3-174e-42f2-bd7c-fd9379f2cdd9&autoAuth=true&ctid=604f1a96-cbe8-43f8-abbf-f8eaf5d85730'
        );
      } else if (this.userRole === 'Emission Efficiency Engineer') {
        this.powerBiUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
          'https://app.powerbi.com/reportEmbed?reportId=e1c3c680-c9c6-4860-8955-e2b6c5968818&autoAuth=true&ctid=604f1a96-cbe8-43f8-abbf-f8eaf5d85730'
        );
      } else if (this.userRole === 'Energy Efficiency Engineer') {
        this.powerBiUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
          'https://app.powerbi.com/reportEmbed?reportId=1b1a4e84-453f-4ca0-ab6a-ca3303fc7777&autoAuth=true&ctid=604f1a96-cbe8-43f8-abbf-f8eaf5d85730'
        );
      } else {
        this.powerBiUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
          'https://app.powerbi.com/reportEmbed?reportId=1380121d-7b93-4c80-8d34-74c9522fb92c&autoAuth=true&ctid=604f1a96-cbe8-43f8-abbf-f8eaf5d85730'
        );
      }
    }
  }

  logout() {
    // Remove user data from localStorage
    localStorage.removeItem('user');
    this.isLoggedIn = false; // Set the user as logged out

    // Redirect to the sign-in page
    this.router.navigate(['/auth/signin']);
  }
}
