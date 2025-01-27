import { TestBed } from '@angular/core/testing';

import { vendorRegistrationService } from './vendorregistration.service';

describe('VendorregistrationService', () => {
  let service: vendorRegistrationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(vendorRegistrationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
