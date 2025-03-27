import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TamkeenComponent } from './tamkeen.component';

describe('TamkeenComponent', () => {
  let component: TamkeenComponent;
  let fixture: ComponentFixture<TamkeenComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TamkeenComponent]
    });
    fixture = TestBed.createComponent(TamkeenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
