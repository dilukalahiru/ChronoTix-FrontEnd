import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { provideRouter } from '@angular/router';
import { HttpClient, provideHttpClient } from '@angular/common/http';
import { routes } from './app/app.routes';

// Bootstrap the application with necessary providers
bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(),   // Providing HttpClient for HTTP requests
    provideRouter(routes), // Providing router configuration
  ]
}).catch(err => console.error(err));
