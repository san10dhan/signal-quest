import { Component, output } from '@angular/core';

@Component({
  selector: 'app-welcome',
  imports: [],
  templateUrl: './welcome.html',
  styleUrl: './welcome.css',
})
export class Welcome {
  readonly startExploring = output<void>();

  onStartExploring(): void {
    this.startExploring.emit();
  }
}
