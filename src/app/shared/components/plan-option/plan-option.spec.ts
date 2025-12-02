import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlanOption } from './plan-option';

describe('PlanOption', () => {
  let component: PlanOption;
  let fixture: ComponentFixture<PlanOption>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PlanOption]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlanOption);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
