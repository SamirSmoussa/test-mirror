import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WtiiraPartnershipComponent } from './wtiira-partnership.component';

describe('WtiiraPartnershipComponent', () => {
  let component: WtiiraPartnershipComponent;
  let fixture: ComponentFixture<WtiiraPartnershipComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WtiiraPartnershipComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WtiiraPartnershipComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
