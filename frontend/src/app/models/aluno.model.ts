export interface Aluno {
  id?: number;
  nome: string;
  matricula: string;
  dataNascimento: string;
  email: string;
  turma?: any;
  notas?: any[];
}