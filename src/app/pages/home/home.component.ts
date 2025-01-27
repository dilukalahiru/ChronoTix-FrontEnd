import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { FooterComponent } from "../../component/footer/footer.component";
import { HeaderComponent } from "../../component/header/header.component";
import { EventsComponent } from "../events/events.component";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule, FooterComponent, EventsComponent, HeaderComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  constructor(private router: Router) {} // Inject Router here

  // Method to handle the "Explore Events" button click
  exploreEvents(): void {
    this.router.navigate(['/events']).then(() => {
      console.log('Navigation to Events page successful!');
    }).catch((error) => {
      console.error('Navigation to Events page failed:', error);
    });
  }
  
}
