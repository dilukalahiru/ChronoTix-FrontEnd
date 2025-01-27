import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BuyTicketService } from '../../service/buyTicket/buy-ticket.service';
import { DashboardComponent } from "../../pages/dashboard/dashboard.component";

@Component({
  selector: 'app-buy-tickets',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, DashboardComponent],
  templateUrl: './buy-tickets.component.html',
  styleUrl: './buy-tickets.component.css'
})
export class BuyTicketsComponent {
  addTicketForm: FormGroup;
  statusMessage: string = '';

  constructor(private fb: FormBuilder, private buyticketService: BuyTicketService) {
    this.addTicketForm = this.fb.group({
      ticketCount: ['', [Validators.required, Validators.min(1)]],
    });
  }

  buyTickets() {
    if (this.addTicketForm.valid) {
      const ticketCount = this.addTicketForm.value.ticketCount;

      this.buyticketService.buyTickets(ticketCount).subscribe({
        next: (response) => {
          this.statusMessage = `Successfully Buy ${ticketCount} tickets.`;
        },
        error: (error) => {
          console.error('Error adding tickets:', error);
          this.statusMessage = 'Failed to Buy tickets. Please try again.';
        },
      });
    } else {
      this.statusMessage = 'Please enter a valid number of tickets.';
    }
  }
}
