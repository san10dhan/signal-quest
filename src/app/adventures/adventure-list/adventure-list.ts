import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { Adventure } from '../../models/adventure';
import { AdventureCard } from '../adventure-card/adventure-card';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { toSignal, takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged, finalize } from 'rxjs';
import { Router } from '@angular/router';
import { AdventureService } from '../../services/adventure';

@Component({
  selector: 'app-adventure-list',
  imports: [AdventureCard, ReactiveFormsModule],
  templateUrl: './adventure-list.html',
  styleUrl: './adventure-list.css',
})
export class AdventureList {
  private readonly router = inject(Router);
  private readonly adventureService = inject(AdventureService);
  private readonly destroyRef = inject(DestroyRef);

  readonly adventures = signal<Adventure[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  readonly filterForm = new FormGroup({
    search: new FormControl('', { nonNullable: true }),

    energy: new FormControl<'all' | 'low' | 'medium' | 'high'>('all', {
      nonNullable: true,
    }),

    difficulty: new FormControl<'all' | 'easy' | 'medium' | 'hard'>('all', {
      nonNullable: true,
    }),
  });

  readonly filterValues = toSignal(
    this.filterForm.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged((previous, current) => {
        return (
          previous.search === current.search &&
          previous.energy === current.energy &&
          previous.difficulty === current.difficulty
        );
      }),
    ),
    {
      initialValue: this.filterForm.getRawValue(),
    },
  );

  readonly filteredAdventures = computed(() => {
    const adventures = this.adventures();
    const filters = this.filterValues();

    const search = filters.search?.trim().toLowerCase();

    return adventures.filter((adventure) => {
      const matchesSearch =
        !search ||
        adventure.title.toLowerCase().includes(search) ||
        adventure.description.toLowerCase().includes(search);

      const matchesEnergy = filters.energy === 'all' || adventure.energy === filters.energy;

      const matchesDifficulty =
        filters.difficulty === 'all' || adventure.difficulty === filters.difficulty;

      return matchesSearch && matchesEnergy && matchesDifficulty;
    });
  });

  constructor() {
    this.loadAdventures();
  }

  private loadAdventures(): void {
    this.loading.set(true);
    this.error.set(null);

    this.adventureService
      .getAdventures()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.loading.set(false)),
      )
      .subscribe({
        next: (adventures) => {
          this.adventures.set(adventures);
        },

        error: () => {
          this.error.set('Unable to load adventures.');
        },
      });
  }

  onAdventureStarted(id: number): void {
    this.router.navigate(['/adventure', id]);
  }
}
