import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  constructor(private api: HttpClient) {}

  loadNumber(): Observable<{ click: number }> {
    return this.api.get<{ click: number }>('https://exxpres.vercel.app/number');
  }
}
