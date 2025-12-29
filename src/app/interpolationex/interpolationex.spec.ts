import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Interpolationex } from './interpolationex';

describe('Interpolationex', () => {
  let component: Interpolationex;
  let fixture: ComponentFixture<Interpolationex>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Interpolationex]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Interpolationex);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
