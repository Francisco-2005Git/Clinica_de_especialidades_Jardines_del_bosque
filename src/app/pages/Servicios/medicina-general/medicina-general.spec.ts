import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MedicinaGeneral } from './medicina-general';

describe('MedicinaGeneral', () => {
  let component: MedicinaGeneral;
  let fixture: ComponentFixture<MedicinaGeneral>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MedicinaGeneral],
    }).compileComponents();

    fixture = TestBed.createComponent(MedicinaGeneral);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
