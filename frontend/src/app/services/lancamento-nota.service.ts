import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LancamentoNota } from '../models/lancamento-nota.model';

@Injectable({
  providedIn: 'root'
})
export class LancamentoNotaService {
  private apiUrl = 'http://localhost:8080/api/lancamentos-notas';

  constructor(private http: HttpClient) { }

  listarTodos(): Observable<LancamentoNota[]> {
    return this.http.get<LancamentoNota[]>(this.apiUrl);
  }

  buscarPorAluno(alunoId: number): Observable<LancamentoNota[]> {
    return this.http.get<LancamentoNota[]>(`${this.apiUrl}/aluno/${alunoId}`);
  }

  criar(lancamento: LancamentoNota): Observable<LancamentoNota> {
    return this.http.post<LancamentoNota>(this.apiUrl, lancamento);
  }

  atualizar(id: number, lancamento: LancamentoNota): Observable<LancamentoNota> {
    return this.http.put<LancamentoNota>(`${this.apiUrl}/${id}`, lancamento);
  }

  deletar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}