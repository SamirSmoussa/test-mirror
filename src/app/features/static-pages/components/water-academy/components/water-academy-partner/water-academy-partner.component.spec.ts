import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WaterAcademyPartnerComponent } from './water-academy-partner.component';

describe('WaterAcademyPartnerComponent', () => {
  let component: WaterAcademyPartnerComponent;
  let fixture: ComponentFixture<WaterAcademyPartnerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WaterAcademyPartnerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WaterAcademyPartnerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
