import { Component } from '@angular/core';
import { ControlPanelService } from '../../service/controlPanelService/control-panel.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-control-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './control-panel.component.html',
  styleUrls: ['./control-panel.component.css'],
})
export class ControlPanelComponent {
  systemStatus: string = 'stopped'; // Tracks the current system status
  noOfUsers: string = ''; // Input for number of users
  noOfVendors: string = ''; // Input for number of vendors
  areInputsFilled: boolean = false; // Input validation status
  isLoading: boolean = false; // Tracks loading state
  errorMessage: string = ''; // Error message for user feedback

  constructor(private controlPanelService: ControlPanelService) {}

  // Validates inputs and updates the `areInputsFilled` flag
  checkInputs(): void {
    const vendors = this.noOfVendors.trim();
    const users = this.noOfUsers.trim();
    const isVendorsValid = /^\d+$/.test(vendors);
    const isUsersValid = /^\d+$/.test(users);

    if (!isVendorsValid) {
      this.errorMessage = 'Number of vendors must be a positive integer.';
      this.areInputsFilled = false;
      return;
    }
    if (!isUsersValid) {
      this.errorMessage = 'Number of users must be a positive integer.';
      this.areInputsFilled = false;
      return;
    }

    this.errorMessage = '';
    this.areInputsFilled = true;
  }

  // Starts the system if inputs are valid
  startSystem(): void {
    this.checkInputs();
    if (!this.areInputsFilled) return;

    this.isLoading = true;
    const payload = {
      noOfVendors: Number(this.noOfVendors),
      noOfUsers: Number(this.noOfUsers),
    };

    this.controlPanelService.startSystem(payload).subscribe({
      next: (response) => {
        console.log('System started successfully:', response);
        this.systemStatus = 'running';
      },
      error: (error) => {
        console.error('Error starting the system:', error);
        this.errorMessage = 'Failed to start the system. Please try again.';
      },
      complete: () => {
        this.isLoading = false;
      },
    });
  }

  // Stops the system
  stopSystem(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.controlPanelService.stopSystem().subscribe({
      next: (response) => {
        console.log('System stopped successfully:', response);
        this.systemStatus = 'stopped';
      },
      error: (error) => {
        console.error('Error stopping the system:', error);
        this.errorMessage = 'Failed to stop the system. Please try again.';
      },
      complete: () => {
        this.isLoading = false;
      },
    });
  }

  resetInpt(){
    this.noOfUsers='';
    this.noOfVendors='';
    this.errorMessage='';
  }
}
