import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableSummaryHome } from './table-summary-home';

describe('TableSummaryHome', () => {
  let component: TableSummaryHome;
  let fixture: ComponentFixture<TableSummaryHome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableSummaryHome]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TableSummaryHome);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
