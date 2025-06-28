import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaRelatedSectorsComponent } from './dga-related-sectors.component';

describe('RelatedSectorsComponent', () => {
  let component: DgaRelatedSectorsComponent;
  let fixture: ComponentFixture<DgaRelatedSectorsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [DgaRelatedSectorsComponent]
    });
    fixture = TestBed.createComponent(DgaRelatedSectorsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
