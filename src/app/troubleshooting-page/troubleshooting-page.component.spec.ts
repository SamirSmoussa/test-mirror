import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TroubleshootingPageComponent } from './troubleshooting-page.component';

describe('TroubleshootingPageComponent', () => {
  let component: TroubleshootingPageComponent;
  let fixture: ComponentFixture<TroubleshootingPageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TroubleshootingPageComponent]
    });
    fixture = TestBed.createComponent(TroubleshootingPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
