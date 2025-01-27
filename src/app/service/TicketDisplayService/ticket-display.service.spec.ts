import { TestBed } from '@angular/core/testing';

import { TicketDisplayService } from './ticket-display.service';

describe('TicketDisplayService', () => {
  let service: TicketDisplayService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TicketDisplayService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
