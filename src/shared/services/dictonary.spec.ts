import { TestBed } from '@angular/core/testing';

import { Dictonary } from './dictonary';

describe('Dictonary', () => {
  let service: Dictonary;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Dictonary);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
