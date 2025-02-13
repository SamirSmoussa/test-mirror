import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SawqiChartComponent } from './sawqi-chart.component';

describe('SawqiChartComponent', () => {
  let component: SawqiChartComponent;
  let fixture: ComponentFixture<SawqiChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SawqiChartComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SawqiChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
