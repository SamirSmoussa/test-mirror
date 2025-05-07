import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceLvlComponent } from './service-lvl.component';

describe('ServiceLvlComponent', () => {
  let component: ServiceLvlComponent;
  let fixture: ComponentFixture<ServiceLvlComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiceLvlComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServiceLvlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
