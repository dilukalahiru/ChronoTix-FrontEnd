import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AddticketService } from '../../service/addticket/addticket.service';

@Component({
  selector: 'app-add-tickets',
  standalone: true,
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './add-tickets.component.html',
  styleUrl: './add-tickets.component.css'
})
export class AddTicketComponent {
    addTicketForm: FormGroup;
    statusMessage: string = '';
  
    constructor(private fb: FormBuilder, private AddticketService: AddticketService) {
      this.addTicketForm = this.fb.group({
        ticketCount: ['', [Validators.required, Validators.min(1)]],

      });
    }
  
    // Method to add tickets
  addTickets(): void {
    if (this.addTicketForm.valid) {
      const ticketCount = this.addTicketForm.value.ticketCount;

      // Call service to add tickets
      this.AddticketService.addTickets(ticketCount).subscribe({
        next: (response) => {
          this.statusMessage = `Successfully added ${ticketCount} tickets.`;
        },
        error: (error) => {
          console.error('Error adding tickets:', error);
          this.statusMessage = 'Failed to add tickets. Please try again.';
        },
      });
    } else {
      this.statusMessage = 'Please enter a valid number of tickets.';
    }
  }
  }