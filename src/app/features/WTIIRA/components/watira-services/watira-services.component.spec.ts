import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WatiraServicesComponent } from './watira-services.component';

describe('WatiraServicesComponent', () => {
  let component: WatiraServicesComponent;
  let fixture: ComponentFixture<WatiraServicesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WatiraServicesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WatiraServicesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
