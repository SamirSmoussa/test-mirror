/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

import { DgaHomeComponent } from './dga-home.component';

describe('DgaHomeComponent', () => {
  let component: DgaHomeComponent;
  let fixture: ComponentFixture<DgaHomeComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [DgaHomeComponent]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DgaHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
