import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TomaLab } from './toma-lab';

describe('TomaLab', () => {
  let component: TomaLab;
  let fixture: ComponentFixture<TomaLab>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TomaLab],
    }).compileComponents();

    fixture = TestBed.createComponent(TomaLab);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
