import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-system-log-button',
  standalone: true,
  imports: [],
  templateUrl: './system-log-button.component.html',
  styleUrl: './system-log-button.component.css'
})
export class SystemLogButtonComponent {
  constructor(private router: Router) {} // Inject Router here

  
  DisplayLog():void {
    window.open(this.router.serializeUrl(this.router.createUrlTree(['/logs'])), '_blank');
  }

}
