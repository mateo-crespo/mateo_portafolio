import { TestBed } from '@angular/core/testing';

import { Projectos } from './projectos';

describe('Projectos', () => {
  let service: Projectos;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Projectos);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
