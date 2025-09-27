import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HistoriasOdontologicas } from './historias-odontologicas';

describe('HistoriasOdontologicas', () => {
  let component: HistoriasOdontologicas;
  let fixture: ComponentFixture<HistoriasOdontologicas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HistoriasOdontologicas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HistoriasOdontologicas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
