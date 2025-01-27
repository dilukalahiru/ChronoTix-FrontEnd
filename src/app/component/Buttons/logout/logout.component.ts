import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-logout',
  standalone: true,
  imports: [],
  templateUrl: './logout.component.html',
  styleUrl: './logout.component.css'
})
export class LogoutComponent {
  constructor(private router: Router) {} // Inject Router here

  logout(): void {
    localStorage.removeItem('token'); // Clear the token
    this.router.navigate(['/home']); // Redirect to login page
  }
}
