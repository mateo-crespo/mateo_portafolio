import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Proyectonuevo } from './proyectonuevo';

describe('Proyectonuevo', () => {
  let component: Proyectonuevo;
  let fixture: ComponentFixture<Proyectonuevo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Proyectonuevo],
    }).compileComponents();

    fixture = TestBed.createComponent(Proyectonuevo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
