import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaLocalizationFieldComponent } from './dga-localization-field.component';

describe('DgaLocalizationFieldComponent', () => {
  let component: DgaLocalizationFieldComponent;
  let fixture: ComponentFixture<DgaLocalizationFieldComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DgaLocalizationFieldComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DgaLocalizationFieldComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
