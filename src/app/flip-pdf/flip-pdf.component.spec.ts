import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlipPdfComponent } from './flip-pdf.component';

describe('FlipPdfComponent', () => {
  let component: FlipPdfComponent;
  let fixture: ComponentFixture<FlipPdfComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FlipPdfComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FlipPdfComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
