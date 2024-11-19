import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RelatedSectorsComponent } from './related-sectors.component';

describe('RelatedSectorsComponent', () => {
  let component: RelatedSectorsComponent;
  let fixture: ComponentFixture<RelatedSectorsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RelatedSectorsComponent]
    });
    fixture = TestBed.createComponent(RelatedSectorsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
