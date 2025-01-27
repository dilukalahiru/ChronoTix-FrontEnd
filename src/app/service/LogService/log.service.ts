import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class LogService {
  private logApiUrl = 'http://localhost:8080/api/v1/logs'; // Replace with actual API endpoint

  constructor(private http: HttpClient) {}

  getLogs(): Observable<string[]> {
    return this.http.get<string[]>(this.logApiUrl);
  }
}
