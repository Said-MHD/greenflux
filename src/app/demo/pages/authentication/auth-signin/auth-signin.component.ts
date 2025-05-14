import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-auth-signin',
  standalone: true,
  imports: [NgIf, FormsModule, RouterModule], // ✅ Add this line
  templateUrl: './auth-signin.component.html',
  styleUrls: ['./auth-signin.component.scss']
})
export class AuthSigninComponent {
  username: string = '';
  password: string = '';
  errorMessage: string = '';

  // List of hardcoded users and their roles
  users = [
    { username: 'maintenancemanager@gmail.com', password: '1234', role: 'Maintenance Manager' },
    { username: 'emissionefficiencyengineer@gmail.com', password: '1234', role: 'Emission Efficiency Engineer' },
    { username: 'energyefficiencyengineer@gmail.com', password: '1234', role: 'Energy Efficiency Engineer' }
  ];

  constructor(private router: Router) {}

  login() {
    // Find the user based on entered username and password
    const user = this.users.find(
      u => u.username === this.username && u.password === this.password
    );

    if (user) {
      // Store the user and role in localStorage for future reference
      localStorage.setItem('user', JSON.stringify(user));
      this.router.navigate(['/dashboard']); // Redirect to dashboard
    } else {
      this.errorMessage = 'Invalid username or password'; // Show error message
    }
  }
}
