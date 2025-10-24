import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LancamentoNotasComponent } from './lancamento-notas.component';

describe('LancamentoNotasComponent', () => {
  let component: LancamentoNotasComponent;
  let fixture: ComponentFixture<LancamentoNotasComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LancamentoNotasComponent]
    });
    fixture = TestBed.createComponent(LancamentoNotasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
