import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaAboutUsComponent } from './dga-about-us.component';

describe('AboutUsComponent', () => {
  let component: DgaAboutUsComponent;
  let fixture: ComponentFixture<DgaAboutUsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaAboutUsComponent]
    });
    fixture = TestBed.createComponent(DgaAboutUsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
