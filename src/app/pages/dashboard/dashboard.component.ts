import { Component } from '@angular/core';
import { ControlPanelComponent } from "../../component/control-panel/control-panel.component";
import { TicketDisplayComponent } from "../../component/ticket-display/ticket-display.component";
import { LogoutComponent } from "../../component/Buttons/logout/logout.component";
import { SystemLogButtonComponent } from "../../component/Buttons/system-log-button/system-log-button.component";
import { ConfigurationDisplayComponent } from "../../component/configuration-display/configuration-display.component";

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [ControlPanelComponent, TicketDisplayComponent, LogoutComponent, SystemLogButtonComponent, ConfigurationDisplayComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'] // Fixed 'styleUrl' to 'styleUrls'
})

export class DashboardComponent {
  
}
