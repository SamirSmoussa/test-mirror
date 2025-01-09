import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaLoaderComponent } from './dga-loader.component';

describe('DgaLoaderComponent', () => {
  let component: DgaLoaderComponent;
  let fixture: ComponentFixture<DgaLoaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DgaLoaderComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DgaLoaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
