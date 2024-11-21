import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WatiiraComponent } from './watiira.component';

describe('WatiiraComponent', () => {
  let component: WatiiraComponent;
  let fixture: ComponentFixture<WatiiraComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [WatiiraComponent]
    });
    fixture = TestBed.createComponent(WatiiraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
