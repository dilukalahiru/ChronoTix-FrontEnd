import { NgIf } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HomeButtonComponent } from "../../component/Buttons/home-button/home-button.component";
import { LogoutComponent } from "../../component/Buttons/logout/logout.component";
import { BuyTicketsComponent } from "../../component/buy-tickets/buy-tickets.component";
import { TicketDisplayService } from '../../service/TicketDisplayService/ticket-display.service';
import { Subscription, interval } from 'rxjs';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [NgIf, HomeButtonComponent, LogoutComponent, BuyTicketsComponent],
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent implements OnInit {
  username: string | null = '';
  availableTickets: number = 0;
  ticketsBought: number = 0;

  constructor(
    private router: Router  ) {}




  ngOnInit(): void {

    // Check if user is logged in (token validation)
    const token = localStorage.getItem('token');
    if (!token) {
      this.router.navigate(['/login']); // Redirect to login if not logged in
    }

    // Simulate fetching user details
    this.username = localStorage.getItem('username') || 'Guest';
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    this.router.navigate(['/login']);
  }
}
