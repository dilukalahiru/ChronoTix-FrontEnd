import { AfterViewInit, Component } from '@angular/core';
import { Router } from '@angular/router';
declare var bootstrap: any; // Declare Bootstrap globally

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [],
  templateUrl: './events.component.html',
  styleUrl: './events.component.css'
})
export class EventsComponent implements AfterViewInit {
  token = localStorage.getItem('token');


  
  constructor(private router: Router) {} // Inject Router here

  bookTicket(): void {
    if(this.token != null){
      this.router.navigate(['/user']).then(() => {
        console.log('Ticket booking successful! Redirecting to user page.');
      }).catch((error) => {
        console.error('Ticket booking failed:', error);
      });
    }else{
      this.router.navigate(['user/login']);
      console.log('user is not log in ! Redirecting to user login page.');
    }
  }

  availableTickets: number = 50;

  slides: string[] = [
    'assets/images/kaleb-nimz--5rA4DRrEXU-unsplash.jpg',
    'assets/images/wan-san-yip-D-_JZhn-8kI-unsplash.jpg',
    'assets/images/anthony-delanoix-hzgs56Ze49s-unsplash.jpg',
  ];
  currentSlideIndex: number = 0;
  currentSlide: string = this.slides[this.currentSlideIndex];

  nextSlide(): void {
    this.currentSlideIndex = (this.currentSlideIndex + 1) % this.slides.length;
    this.currentSlide = this.slides[this.currentSlideIndex];
  }

  prevSlide(): void {
    this.currentSlideIndex =
      (this.currentSlideIndex - 1 + this.slides.length) % this.slides.length;
    this.currentSlide = this.slides[this.currentSlideIndex];
  }

  ngAfterViewInit() {
    const myCarousel = document.querySelector('#carouselExampleCaptions');
    if (myCarousel) {  // Null check
      new bootstrap.Carousel(myCarousel, {
        interval: 3000,   // Auto-slide every 3 seconds
        ride: 'carousel'
      });
  }

}
}
