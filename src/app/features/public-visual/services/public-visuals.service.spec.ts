import { TestBed } from '@angular/core/testing';

import { PublicVisualsService } from './public-visuals.service';

describe('PublicVisualsService', () => {
  let service: PublicVisualsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PublicVisualsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
