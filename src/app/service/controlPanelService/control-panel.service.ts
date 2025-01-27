import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ControlPanelService {
  private baseUrl = 'http://localhost:8080/api/v1/control'; // Base URL for backend

  constructor(private http: HttpClient) {}

  // Start system API call
  startSystem(payload: { noOfVendors: number; noOfUsers: number }): Observable<string> {
    return this.http.post<string>(`${this.baseUrl}/start`, payload, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
    });
  }

  // Stop system API call
  stopSystem(): Observable<string> {
    return this.http.post<string>(`${this.baseUrl}/stop`, null, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
    });
  }
}
