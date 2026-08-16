import { Directive, effect, ElementRef, inject, input } from '@angular/core';
import { Difficulty } from '../models/adventure';

@Directive({
  selector: '[appDifficulty]',
})
export class DifficultyDirective {
  private readonly host = inject(ElementRef);
  readonly difficulty = input.required<Difficulty>({ alias: 'appDifficulty' });
  constructor() {
    effect(() => {
      const difficulty = this.difficulty();

      switch (difficulty) {
        case 'easy':
          this.host.nativeElement.style.color = '#166534';
          this.host.nativeElement.style.backgroundColor = '#dcfce7';
          break;

        case 'medium':
          this.host.nativeElement.style.color = '#9a3412';
          this.host.nativeElement.style.backgroundColor = '#ffedd5';
          break;

        case 'hard':
          this.host.nativeElement.style.color = '#991b1b';
          this.host.nativeElement.style.backgroundColor = '#fee2e2';
          break;
      }
    });
  }
}
