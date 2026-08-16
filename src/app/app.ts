import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Adventure } from './models/adventure';
import { AdventureService } from './services/adventure';
import { catchError, finalize, of } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('signal-quest');
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);
  readonly showAdventures = signal(false);
  private readonly adventureService = inject(AdventureService);

  adventures = signal<Adventure[]>([]);

  startExploring(): void {
    this.showAdventures.set(true);
    this.loading.set(true);
    this.error.set(null);
    this.adventureService
      .getAdventures()
      .pipe(
        catchError(() => {
          this.error.set('Unable to load adventures.');
          return of([]);
        }),
        finalize(() => this.loading.set(false)),
      )
      .subscribe({
        next: (adventures) => this.adventures.set(adventures),
      });
  }

  onAdventureStarted(id: number): void {
    console.log('Adventure started:', id);
  }
}
