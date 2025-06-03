import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OpenDataRequestComponent } from './open-data-request.component';

describe('OpenDataRequestComponent', () => {
  let component: OpenDataRequestComponent;
  let fixture: ComponentFixture<OpenDataRequestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OpenDataRequestComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OpenDataRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
