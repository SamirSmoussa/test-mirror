import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OpenDataPolicyComponent } from './open-data-policy.component';

describe('OpenDataPolicyComponent', () => {
  let component: OpenDataPolicyComponent;
  let fixture: ComponentFixture<OpenDataPolicyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OpenDataPolicyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OpenDataPolicyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
