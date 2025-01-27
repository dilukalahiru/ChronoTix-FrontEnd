import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BuyTicketService {
  private apiBaseUrl = 'http://localhost:8080/api/v1'; 

  constructor(private http: HttpClient) { }

  buyTickets(ticketCount  : number): Observable<string>{
    const url = `${this.apiBaseUrl}/tickets/buy`;
    const payload = { count: ticketCount }; 
    return this.http.post(url, payload, { responseType: 'text' });  }
}
