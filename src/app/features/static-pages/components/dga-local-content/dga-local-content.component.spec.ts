import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaLocalContentComponent } from './dga-local-content.component';

describe('LocalContentComponent', () => {
  let component: DgaLocalContentComponent;
  let fixture: ComponentFixture<DgaLocalContentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaLocalContentComponent]
    });
    fixture = TestBed.createComponent(DgaLocalContentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});


