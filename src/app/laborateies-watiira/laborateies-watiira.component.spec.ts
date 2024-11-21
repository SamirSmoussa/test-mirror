import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LaborateiesWatiiraComponent } from './laborateies-watiira.component';

describe('LaborateiesWatiiraComponent', () => {
  let component: LaborateiesWatiiraComponent;
  let fixture: ComponentFixture<LaborateiesWatiiraComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LaborateiesWatiiraComponent]
    });
    fixture = TestBed.createComponent(LaborateiesWatiiraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
