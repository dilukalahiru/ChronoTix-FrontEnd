import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class VendorauthService {
  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<any> {
    // Replace with your backend endpoint for login
    return this.http.post('http://localhost:8080/api/getVendors', { username, password });
  }
}
