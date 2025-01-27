import { Component } from '@angular/core';
import { vendorRegistrationService } from '../../../service/vendorregistrationService/vendorregistration.service';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { HomeButtonComponent } from '../../Buttons/home-button/home-button.component';

@Component({
  selector: 'app-vendorregister',
  standalone: true,
  imports: [FormsModule, NgIf, HomeButtonComponent],
  templateUrl: './vendorregister.component.html',
  styleUrl: './vendorregister.component.css'
})
export class VendorregisterComponent {

  vendor = {
    name: '',
    username:'',
    email:'',
    password: '',
    repassword:'',
  };

  constructor(
    private vednorregistrationService: vendorRegistrationService,
    private routes: Router,
  ) {}

  navigateVendorLogin(){
    this.routes.navigate(['/vendor/login'])
  }

  
  onSubmit() {
    this.vednorregistrationService.addVendor(this.vendor).subscribe({
      next: (response) => {
        console.log('vendor registered successfully:', response);
        alert('User registered successfully!');
        this.navigateVendorLogin();
      },
      error: (error) => {
        console.error('Error registering user:', error);
        alert('Error during registration.');
      }
    });
  }
}
