import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  constructor(private router: Router) {} // Inject Router here

  Userlogin(): void {
    localStorage.removeItem('token'); // Clear the token
    this.router.navigate(['user/login']); // Redirect to login page
  }

  UserRegistration():void{
    localStorage.removeItem('token'); // Clear the token
    this.router.navigate(['user/registration']); 
  }

  vendorlogin(): void {
    localStorage.removeItem('token'); // Clear the token
    this.router.navigate(['vendor/login']); // Redirect to login page
  }
  
  vendorRegistration():void{
    localStorage.removeItem('token'); // Clear the token
    this.router.navigate(['vendor/registration']); 
  }

}
