import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, expect, it, vi } from 'vitest';

import { AdventureCard } from './adventure-card';
import { Adventure } from '../../models/adventure';

describe('AdventureCard', () => {
  let fixture: ComponentFixture<AdventureCard>;
  let component: AdventureCard;

  const adventure: Adventure = {
    id: 1,
    title: 'Three Shape Sketch',
    description: 'Draw something using only three basic shapes.',
    category: 'creative',
    duration: 15,
    energy: 'low',
    difficulty: 'easy',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdventureCard],
    }).compileComponents();

    fixture = TestBed.createComponent(AdventureCard);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('adventure', adventure);

    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should display the adventure title', () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('h2')?.textContent).toContain('Three Shape Sketch');
  });

  it('should display the adventure duration', () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(element.textContent).toContain('15 min');
  });

  it('should emit the adventure id when Start Adventure is clicked', () => {
    const emitSpy = vi.spyOn(component.start, 'emit');

    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');

    button.click();

    expect(emitSpy).toHaveBeenCalledWith(1);
  });
});
