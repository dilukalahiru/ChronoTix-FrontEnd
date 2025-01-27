import { Component } from '@angular/core';
import { DashboardComponent } from "../dashboard/dashboard.component";
import { AddTicketComponent } from "../../component/add-tickets/add-tickets.component";
import { LogoutComponent } from "../../component/Buttons/logout/logout.component";
import { HomeButtonComponent } from "../../component/Buttons/home-button/home-button.component";
import { ControlPanelComponent } from "../../component/control-panel/control-panel.component";

@Component({
  selector: 'app-vendor',
  standalone: true,
  imports: [AddTicketComponent, LogoutComponent, HomeButtonComponent, DashboardComponent, ControlPanelComponent],
  templateUrl: './vendor.component.html',
  styleUrl: './vendor.component.css'
})
export class VendorComponent {

  
}
