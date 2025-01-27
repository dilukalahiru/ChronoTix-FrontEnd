import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { config } from './app/app.config.server';

// The bootstrap function for SSR (Angular Universal)
const bootstrap = () => bootstrapApplication(AppComponent, config);

// Export the bootstrap function as default to be used in your server-side app
export default bootstrap;
