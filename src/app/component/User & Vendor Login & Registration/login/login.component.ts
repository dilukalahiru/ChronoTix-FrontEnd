import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient, provideHttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HomeButtonComponent } from "../../Buttons/home-button/home-button.component";
import { UserRegisterComponent } from "../../Buttons/user-register/user-register.component";

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, HomeButtonComponent, UserRegisterComponent],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],

})
export class LoginComponent {
  loginForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router // Inject Router here
  ) {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      const { username, password } = this.loginForm.value;
  
      this.http.post('http://localhost:8080/api/auth/login', { username, password })
        .subscribe({
          next: (response: any) => {
            // Assuming the response contains a 'token' field (as sent from backend)
            console.log('Login successful', response);
  
            if (response && response.token) {
              // Save token in localStorage/sessionStorage
              localStorage.setItem('token', response.token);
              localStorage.setItem('username', username);
  
              // Redirect to dashboard page after successful login
              this.router.navigate(['/user']);
            } else {
              alert('No token received from backend');
            }
          },
          error: (err) => {
            console.error('Login failed', err);
            alert('Invalid username or password');
          }
        });
    } else {
      console.log('Form is invalid');
    }
  }
  
}
