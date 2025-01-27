import { Component } from '@angular/core';
import { RegistrationService } from '../../../service/registration.service/registration.service';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { HomeButtonComponent } from "../../Buttons/home-button/home-button.component";

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, NgIf, HomeButtonComponent],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  user = {
    name: '',
    username:'',
    email:'',
    password: '',
    repassword:'',
  };

  constructor(
    private registrationService: RegistrationService,
    private router: Router
  ) {}

  goToTicketDisplay() {
    this.router.navigate(['/user/login']);
  }
  
  
  onSubmit() {
    this.registrationService.addUser(this.user).subscribe({
      next: (response) => {
        console.log('User registered successfully:', response);
        alert('User registered successfully!');
        this.goToTicketDisplay();
      },
      error: (error) => {
        console.error('Error registering user:', error);
        alert('Error during registration.');
      }
    });
  }
}
