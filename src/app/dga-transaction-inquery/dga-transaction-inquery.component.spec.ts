import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DgaTransactionInqueryComponent } from './dga-transaction-inquery.component';

describe('DgaTransactionInqueryComponent', () => {
  let component: DgaTransactionInqueryComponent;
  let fixture: ComponentFixture<DgaTransactionInqueryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DgaTransactionInqueryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DgaTransactionInqueryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
