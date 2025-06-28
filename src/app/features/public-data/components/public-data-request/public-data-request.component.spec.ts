import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PublicDataRequestComponent } from './public-data-request.component';

describe('PublicDataRequestComponent', () => {
  let component: PublicDataRequestComponent;
  let fixture: ComponentFixture<PublicDataRequestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PublicDataRequestComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PublicDataRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
