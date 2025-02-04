import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SawqiUiComponent } from './sawqi-ui.component';

describe('SawqiUiComponent', () => {
  let component: SawqiUiComponent;
  let fixture: ComponentFixture<SawqiUiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SawqiUiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SawqiUiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
