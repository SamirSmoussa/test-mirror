import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaSiteMapComponent } from './dga-site-map.component';

describe('SiteMapComponent', () => {
  let component: DgaSiteMapComponent;
  let fixture: ComponentFixture<DgaSiteMapComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaSiteMapComponent]
    });
    fixture = TestBed.createComponent(DgaSiteMapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
