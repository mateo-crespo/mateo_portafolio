import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Projecs } from './projecs';

describe('Projecs', () => {
  let component: Projecs;
  let fixture: ComponentFixture<Projecs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Projecs],
    }).compileComponents();

    fixture = TestBed.createComponent(Projecs);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
