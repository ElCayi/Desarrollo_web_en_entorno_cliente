import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Serie } from '../models/serie.interface';

@Injectable({
  providedIn: 'root'
})
export class SeriesService {
  private http = inject(HttpClient);
  private apiUrl = 'https://peticiones.online/api/series';

  getAll(): Observable<Serie[]> {
    return this.http.get<Serie[]>(this.apiUrl);
  }

  create(serie: Serie): Observable<Serie> {
    return this.http.post<Serie>(this.apiUrl, serie);
  }
}
