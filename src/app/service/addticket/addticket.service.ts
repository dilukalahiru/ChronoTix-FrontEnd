import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AddticketService {
  private apiBaseUrl = 'http://localhost:8080/api/v1/tickets'; // backend URL

  constructor(private http: HttpClient) { }

  // Method to add tickets to the pool
  addTickets(ticketCount: number): Observable<string> {
    const url = `${this.apiBaseUrl}/add`;
    const payload = { count: ticketCount }; // Sending the count in the request body
    return this.http.post(url, payload, { responseType: 'text' });
  }
}
