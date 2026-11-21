import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RadIma } from './rad-ima';

describe('RadIma', () => {
  let component: RadIma;
  let fixture: ComponentFixture<RadIma>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RadIma],
    }).compileComponents();

    fixture = TestBed.createComponent(RadIma);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
