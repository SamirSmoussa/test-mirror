import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaOrganizationStructureComponent } from './dga-organization-structure.component';

describe('OrganizationStructureComponent', () => {
  let component: DgaOrganizationStructureComponent;
  let fixture: ComponentFixture<DgaOrganizationStructureComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaOrganizationStructureComponent]
    });
    fixture = TestBed.createComponent(DgaOrganizationStructureComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
