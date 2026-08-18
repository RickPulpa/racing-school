import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApparelOficial } from './apparel-oficial';

describe('ApparelOficial', () => {
  let component: ApparelOficial;
  let fixture: ComponentFixture<ApparelOficial>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApparelOficial]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ApparelOficial);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
