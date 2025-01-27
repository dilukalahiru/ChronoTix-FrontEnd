import { Component, OnInit, OnDestroy, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { TicketDisplayService } from '../../service/TicketDisplayService/ticket-display.service';
import { interval, merge, Subscription } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { NgxChartsModule } from '@swimlane/ngx-charts';

@Component({
  selector: 'app-ticket-display',
  standalone: true,
  imports: [NgxChartsModule],
  templateUrl: './ticket-display.component.html',
  styleUrls: ['./ticket-display.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,  // Optimize change detection
})
export class TicketDisplayComponent implements OnInit, OnDestroy {
  ticketPoolSize: number = 0;
  ticketCount: number = 0;
  availableTicket: number = 0;
  systemStatus: string = '';
  activeUsers: number = 0;
  activeVendors: number = 0;

  pieData = [
    { name: 'Tickets', value: 0 },
    { name: 'Available', value: 1 }
  ];

  private subscriptions: Subscription = new Subscription();

  constructor(
    private ticketDisplayService: TicketDisplayService,
    private cdr: ChangeDetectorRef  // Inject ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.fetchAllData(); // Initial Fetch

    // Merge data fetching and update every 1000ms
    const refresh$ = interval(1000).pipe(
      switchMap(() =>
        merge(
          this.ticketDisplayService.getTicketCount(),
          this.ticketDisplayService.getSystemRunning(),
          this.ticketDisplayService.getActiveUsers()
        )
      )
    ).subscribe({
      next: (response) => this.handleResponse(response),
      error: (err) => console.error('Error during refresh:', err)
    });

    this.subscriptions.add(refresh$); // Cleanup on destroy
  }

  fetchAllData(): void {
    this.fetchTicketCount();
    this.fetchSystemStatus();
    this.fetchActiveUsers();
    this.updatePieChart();
  }

  handleResponse(response: any): void {
    if (response && typeof response === 'object') {
      if ('ticketCount' in response && 'TicketPoolSize' in response) {
        this.ticketCount = response.ticketCount;
        this.ticketPoolSize = response.TicketPoolSize;
        this.availableTicket = this.ticketPoolSize - this.ticketCount;
        this.updatePieChart();
      } else if ('users' in response && 'vendors' in response) {
        this.activeUsers = response.users;
        this.activeVendors = response.vendors;
      } else {
        console.error("Unexpected response format:", response);
      }
    } else if (typeof response === 'string') {
      this.systemStatus = response;
    } else {
      console.error("Invalid response type:", response);
    }

    // Manually trigger change detection if using OnPush
    this.cdr.markForCheck();  // This will check for changes
  }

  updatePieChart(): void {
    this.pieData = [
      { name: `Ticket:${this.ticketCount}`, value: this.ticketCount },
      { name: `Slots:${this.availableTicket}`, value: this.availableTicket }
    ];
    this.cdr.markForCheck();  // Ensure chart updates on changes
  }

  fetchTicketCount(): void {
    this.ticketDisplayService.getTicketCount().subscribe({
      next: (count) => {
        this.ticketCount = count.ticketCount;
        this.ticketPoolSize = count.TicketPoolSize;
        this.availableTicket = this.ticketPoolSize - this.ticketCount;
        this.updatePieChart();
      },
      error: (error) => console.error('Error fetching ticket count:', error)
    });
  }

  fetchSystemStatus(): void {
    this.ticketDisplayService.getSystemRunning().subscribe({
      next: (status) => (this.systemStatus = status),
      error: (err) => console.error('Error fetching system status:', err)
    });
  }

  fetchActiveUsers(): void {
    this.ticketDisplayService.getActiveUsers().subscribe({
      next: (active) => {
        this.activeUsers = active.users;
        this.activeVendors = active.vendors;
      },
      error: (activeErr) => console.error('Error fetching active users:', activeErr)
    });
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();  // Cleanup
  }
}
