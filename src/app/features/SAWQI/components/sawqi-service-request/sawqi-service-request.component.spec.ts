import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SawqiServiceRequestComponent } from './sawqi-service-request.component';

describe('SawqiServiceRequestComponent', () => {
  let component: SawqiServiceRequestComponent;
  let fixture: ComponentFixture<SawqiServiceRequestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SawqiServiceRequestComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SawqiServiceRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
