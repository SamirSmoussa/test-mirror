import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SawaqiComponent } from './sawaqi.component';

describe('SawaqiComponent', () => {
  let component: SawaqiComponent;
  let fixture: ComponentFixture<SawaqiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SawaqiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SawaqiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
