import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TicketDisplayService {
  private ticketUrl = 'http://localhost:8080/api/v1/tickets';

  constructor(private http: HttpClient) { }

  // Fetch ticket count
  getTicketCount(): Observable<{ticketCount:number;TicketPoolSize:number}> {
    return this.http.get<{ticketCount:number;TicketPoolSize:number}>(`${this.ticketUrl}/count`);
  }

  getSystemRunning(): Observable<string>{
    return this.http.get(`${this.ticketUrl}/systemRunning`,{responseType :'text'});
  }

  getActiveUsers(): Observable<{users:number;vendors:number}>{
    return this.http.get<{users:number;vendors:number}>(`${this.ticketUrl}/getActiveUsers`);
  }
}

