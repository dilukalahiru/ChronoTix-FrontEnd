import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-vendor-register',
  standalone: true,
  imports: [],
  templateUrl: './vendor-register.component.html',
  styleUrl: './vendor-register.component.css'
})
export class VendorRegisterComponent {
  constructor(private router:Router){}

  navigateRegister(){
    this.router.navigate(['vendor/registration'])
  }

}
