import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ClickService {
  constructor(private http: HttpClient) {}

  ncrement(): Observable<{ click: number }> {
    return this.http.post<{ click: number }>(
      'https://exxpres.vercel.app/number/increment',
      {}
    );
  }
}
