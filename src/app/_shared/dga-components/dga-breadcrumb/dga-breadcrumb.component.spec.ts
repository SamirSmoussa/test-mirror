import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaBreadcrumbComponent } from './dga-breadcrumb.component';

describe('DgaBreadcrumbComponent', () => {
  let component: DgaBreadcrumbComponent;
  let fixture: ComponentFixture<DgaBreadcrumbComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaBreadcrumbComponent]
    });
    fixture = TestBed.createComponent(DgaBreadcrumbComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
