import { NgFor, NgIf } from '@angular/common';
import { Component,Input, OnInit } from '@angular/core';
import { interval } from 'rxjs';
import { LogService } from '../../service/LogService/log.service';
import { LogoutComponent } from "../Buttons/logout/logout.component";
import { HomeComponent } from "../../pages/home/home.component";
import { HomeButtonComponent } from "../Buttons/home-button/home-button.component";
@Component({
  selector: 'app-log-display-component',
  standalone: true,
  imports: [NgIf, NgFor, LogoutComponent, HomeComponent, HomeButtonComponent],
  templateUrl: './log-display-component.component.html',
  styleUrl: './log-display-component.component.css'
})
export class LogDisplayComponentComponent implements OnInit {
  logs: string[] = []; // To store logs fetched from the backend
  errorMessage: string | null = null;

  constructor(private logService: LogService) {}

  ngOnInit(): void {
    this.fetchLogs(); // Fetch logs on component initialization

    // Poll every 2 seconds for updates (optional, replace with WebSocket if needed)
    interval(2000).subscribe(() => this.fetchLogs());
  }

  fetchLogs(): void {
    this.logService.getLogs().subscribe(
      (data) => {
        this.logs = data;
        this.errorMessage = null; // Clear error message on successful fetch
      },
      (error) => {
        this.errorMessage = 'Error fetching logs: ' + error.message;
      }
    );
  }
}
