import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WaterAuthorityStrategyComponent } from './water-authority-strategy.component';

describe('WaterAuthorityStrategyComponent', () => {
  let component: WaterAuthorityStrategyComponent;
  let fixture: ComponentFixture<WaterAuthorityStrategyComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [WaterAuthorityStrategyComponent]
    });
    fixture = TestBed.createComponent(WaterAuthorityStrategyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
