import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WatiiraLayoutComponent } from './watiira-layout.component';

describe('WatiiraLayoutComponent', () => {
  let component: WatiiraLayoutComponent;
  let fixture: ComponentFixture<WatiiraLayoutComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [WatiiraLayoutComponent]
    });
    fixture = TestBed.createComponent(WatiiraLayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
