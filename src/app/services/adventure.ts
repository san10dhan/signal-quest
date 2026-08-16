import { inject, Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { Adventure } from '../models/adventure';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class AdventureService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = '/adventures.json';

  getAdventures(): Observable<Adventure[]> {
    return this.http.get<Adventure[]>(this.apiUrl);
  }

  getAdventureById(id: number): Observable<Adventure | undefined> {
    return this.getAdventures().pipe(
      map((adventures) => adventures.find((adventure) => adventure.id === id)),
    );
  }
}
