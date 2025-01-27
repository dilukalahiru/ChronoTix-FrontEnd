import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

interface Vendor {
  name: string;
  email: string;
  password: string;
  repassword: string;
}

@Injectable({
  providedIn: 'root'
})
export class vendorRegistrationService {
  private apiUrl = 'http://localhost:8080/api/v1/addvendor';

  constructor(private http: HttpClient) {}

  addVendor(Vendor: Vendor): Observable<any> {
    return this.http.post(this.apiUrl, Vendor);
  }
}
