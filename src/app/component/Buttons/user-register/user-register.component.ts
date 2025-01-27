import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-register',
  standalone: true,
  imports: [],
  templateUrl: './user-register.component.html',
  styleUrl: './user-register.component.css'
})
export class UserRegisterComponent {
  constructor(private routers:Router){}

  navigateUserRegister(){
    this.routers.navigate(['user/registration'])
  }
}
