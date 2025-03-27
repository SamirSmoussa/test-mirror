import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReusableHeaderBreadcrumbComponent } from './reusable-header-breadcrumb.component';

describe('ReusableHeaderBreadcrumbComponent', () => {
  let component: ReusableHeaderBreadcrumbComponent;
  let fixture: ComponentFixture<ReusableHeaderBreadcrumbComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ReusableHeaderBreadcrumbComponent]
    });
    fixture = TestBed.createComponent(ReusableHeaderBreadcrumbComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
