import { TestBed } from '@angular/core/testing';

import { ObjectServices } from './object-services';

describe('ObjectServices', () => {
  let service: ObjectServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ObjectServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
