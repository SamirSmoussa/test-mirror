import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaEventPageComponent } from './dga-event-page.component';

describe('DgaEventPageComponent', () => {
  let component: DgaEventPageComponent;
  let fixture: ComponentFixture<DgaEventPageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaEventPageComponent]
    });
    fixture = TestBed.createComponent(DgaEventPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
