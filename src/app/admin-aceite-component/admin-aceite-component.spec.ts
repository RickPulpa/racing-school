import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminAceiteComponent } from './admin-aceite-component';

describe('AdminAceiteComponent', () => {
  let component: AdminAceiteComponent;
  let fixture: ComponentFixture<AdminAceiteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminAceiteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminAceiteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
