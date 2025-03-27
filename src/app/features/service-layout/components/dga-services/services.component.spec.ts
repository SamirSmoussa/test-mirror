/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

import { DgaServicesComponent } from './dga-services.component';

describe('ServicesComponent', () => {
  let component: DgaServicesComponent;
  let fixture: ComponentFixture<DgaServicesComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [DgaServicesComponent]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DgaServicesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
