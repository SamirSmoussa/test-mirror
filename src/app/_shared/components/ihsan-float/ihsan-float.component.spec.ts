import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IhsanFloatComponent } from './ihsan-float.component';

describe('IhsanFloatComponent', () => {
  let component: IhsanFloatComponent;
  let fixture: ComponentFixture<IhsanFloatComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IhsanFloatComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IhsanFloatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
