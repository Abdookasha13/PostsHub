import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cardfr } from './cardfr';

describe('Cardfr', () => {
  let component: Cardfr;
  let fixture: ComponentFixture<Cardfr>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cardfr]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Cardfr);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
