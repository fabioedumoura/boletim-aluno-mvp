import { Aluno } from './aluno.model';
import { Avaliacao } from './avaliacao.model';

export interface LancamentoNota {
  id?: number;
  aluno: Aluno;
  avaliacao: Avaliacao;
  nota: number;
}