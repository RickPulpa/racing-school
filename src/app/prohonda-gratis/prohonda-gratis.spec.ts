import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProhondaGratis } from './prohonda-gratis';

describe('ProhondaGratis', () => {
  let component: ProhondaGratis;
  let fixture: ComponentFixture<ProhondaGratis>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProhondaGratis]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProhondaGratis);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
