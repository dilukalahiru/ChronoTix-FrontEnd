import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './component/User & Vendor Login & Registration/login/login.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { AuthGuard } from './guards/auth.guard';
import { LogDisplayComponentComponent } from './component/log-display-component/log-display-component.component';
import { UserComponent } from './pages/user/user.component';
import { VendorComponent } from './pages/vendor/vendor.component';
import { VendorregisterComponent } from './component/User & Vendor Login & Registration/vendorregister/vendorregister.component';
import { VendorloginComponent } from './component/User & Vendor Login & Registration/vendorlogin/vendorlogin.component';
import { RegisterComponent } from './component/User & Vendor Login & Registration/register/register.component';
import { EventsComponent } from './pages/events/events.component';

export const routes: Routes = [
      { path: '', redirectTo: '/home', pathMatch: 'full' },
      { path: 'home', component: HomeComponent },

      { path: 'vendor/registration', component: VendorregisterComponent },
      { path: 'vendor/login', component: VendorloginComponent },
   
      { path: 'user/registration', component: RegisterComponent },
      { path: 'user/login', component: LoginComponent },
   
      { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
      { path: 'vendor', component:VendorComponent,canActivate:[AuthGuard]},
      { path: 'user', component:UserComponent,canActivate:[AuthGuard]},
      { path: 'user', redirectTo: '/login', pathMatch: 'full' },

      { path: 'logs', component: LogDisplayComponentComponent, canActivate: [AuthGuard] },
      { path: 'events',component:EventsComponent},

      { path: '**', redirectTo: '/home', pathMatch: 'full' }, // Catch-all route
];
