import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvestmentContactUsComponent } from './investment-contact-us.component';

describe('InvestmentContactUsComponent', () => {
  let component: InvestmentContactUsComponent;
  let fixture: ComponentFixture<InvestmentContactUsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InvestmentContactUsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InvestmentContactUsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
