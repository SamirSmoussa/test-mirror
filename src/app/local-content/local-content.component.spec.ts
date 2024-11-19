import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LocalContentComponent } from './local-content.component';

describe('LocalContentComponent', () => {
  let component: LocalContentComponent;
  let fixture: ComponentFixture<LocalContentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LocalContentComponent]
    });
    fixture = TestBed.createComponent(LocalContentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});


