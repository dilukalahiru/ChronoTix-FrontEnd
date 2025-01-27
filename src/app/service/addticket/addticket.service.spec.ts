import { TestBed } from '@angular/core/testing';

import { AddticketService } from './addticket.service';

describe('AddticketService', () => {
  let service: AddticketService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AddticketService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
