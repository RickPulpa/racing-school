import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Pilotos } from './pilotos';

describe('Pilotos', () => {
  let component: Pilotos;
  let fixture: ComponentFixture<Pilotos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pilotos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Pilotos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
