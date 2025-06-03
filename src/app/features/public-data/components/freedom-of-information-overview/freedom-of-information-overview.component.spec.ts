import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FreedomOfInformationOverviewComponent } from './freedom-of-information-overview.component';

describe('FreedomOfInformationOverviewComponent', () => {
  let component: FreedomOfInformationOverviewComponent;
  let fixture: ComponentFixture<FreedomOfInformationOverviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FreedomOfInformationOverviewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FreedomOfInformationOverviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
