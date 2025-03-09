import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputWithDropdownComponent } from './input-with-dropdown.component';

describe('InputWithDropdownComponent', () => {
  let component: InputWithDropdownComponent;
  let fixture: ComponentFixture<InputWithDropdownComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InputWithDropdownComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InputWithDropdownComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
