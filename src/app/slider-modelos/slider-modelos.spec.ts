import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SliderModelos } from './slider-modelos';

describe('SliderModelos', () => {
  let component: SliderModelos;
  let fixture: ComponentFixture<SliderModelos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SliderModelos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SliderModelos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
