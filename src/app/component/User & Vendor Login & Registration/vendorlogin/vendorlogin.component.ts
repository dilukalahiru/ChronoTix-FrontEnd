import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HomeButtonComponent } from "../../Buttons/home-button/home-button.component";
import { VendorregisterComponent } from "../vendorregister/vendorregister.component";
import { VendorRegisterComponent } from "../../Buttons/vendor-register/vendor-register.component";

@Component({
  selector: 'app-vendorlogin',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HomeButtonComponent, VendorregisterComponent, VendorRegisterComponent],
  templateUrl: './vendorlogin.component.html',
  styleUrl: './vendorlogin.component.css'
})
export class VendorloginComponent {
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
      this.http.post('http://localhost:8080/api/v1/login', { username, password })
        .subscribe({
          next: (response: any) => {
            // Assuming the response contains a JWT token
            console.log('Login successful', response);
            
            // Save token in localStorage/sessionStorage
            localStorage.setItem('token', response.token);

            // Redirect to Vendor page after successful login
            this.router.navigate(['/vendor']);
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
