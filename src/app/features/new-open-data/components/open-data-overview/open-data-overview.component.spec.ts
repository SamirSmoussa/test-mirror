import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OpenDataOverviewComponent } from './open-data-overview.component';

describe('OpenDataOverviewComponent', () => {
  let component: OpenDataOverviewComponent;
  let fixture: ComponentFixture<OpenDataOverviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OpenDataOverviewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OpenDataOverviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
