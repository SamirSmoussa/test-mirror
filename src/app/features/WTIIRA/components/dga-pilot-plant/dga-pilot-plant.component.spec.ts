import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaPilotPlantComponent } from './dga-pilot-plant.component';

describe('PilotPlantComponent', () => {
  let component: DgaPilotPlantComponent;
  let fixture: ComponentFixture<DgaPilotPlantComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DgaPilotPlantComponent]
    });
    fixture = TestBed.createComponent(DgaPilotPlantComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
