import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgalocalizationItemsComponent } from './dga-localization-items.component';

describe('DgalocalizationItemsComponent', () => {
  let component: DgalocalizationItemsComponent;
  let fixture: ComponentFixture<DgalocalizationItemsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DgalocalizationItemsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DgalocalizationItemsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
