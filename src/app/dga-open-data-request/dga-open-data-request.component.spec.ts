import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaOpenDataRequestComponent } from './dga-open-data-request.component';

describe('OpenDataRequestComponent', () => {
  let component: DgaOpenDataRequestComponent;
  let fixture: ComponentFixture<DgaOpenDataRequestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaOpenDataRequestComponent]
    });
    fixture = TestBed.createComponent(DgaOpenDataRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
