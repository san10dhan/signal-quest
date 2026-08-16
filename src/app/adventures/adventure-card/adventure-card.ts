import { Component, input, output } from '@angular/core';
import { Adventure } from '../../models/adventure';
import { DifficultyDirective } from '../../directives/difficulty.directive';
import { DurationPipe } from '../../pipes/duration-pipe';

@Component({
  selector: 'app-adventure-card',
  imports: [DifficultyDirective, DurationPipe],
  templateUrl: './adventure-card.html',
  styleUrl: './adventure-card.css',
})
export class AdventureCard {
  readonly adventure = input.required<Adventure>();
  readonly start = output<number>();

  onStart(): void {
    this.start.emit(this.adventure().id);
  }
}
