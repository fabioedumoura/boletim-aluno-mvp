import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Aluno } from '../../models/aluno.model';
import { AlunoService } from '../../services/aluno.service';

@Component({
  selector: 'app-aluno-lista',
  templateUrl: './aluno-lista.component.html',
  styleUrls: ['./aluno-lista.component.css']
})
export class AlunoListaComponent implements OnInit {
  alunos: Aluno[] = [];
  carregando = false;
  erro = '';

  constructor(
    private alunoService: AlunoService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.carregarAlunos();
  }

  carregarAlunos(): void {
    this.carregando = true;
    this.erro = '';
    
    this.alunoService.listarTodos().subscribe({
      next: (data) => {
        this.alunos = data;
        this.carregando = false;
      },
      error: (err) => {
        this.erro = 'Erro ao carregar alunos. Verifique se o backend está rodando.';
        this.carregando = false;
        console.error(err);
      }
    });
  }

  deletarAluno(id: number | undefined): void {
    if (!id) return;
    
    if (confirm('Deseja realmente excluir este aluno?')) {
      this.alunoService.deletar(id).subscribe({
        next: () => {
          this.carregarAlunos();
        },
        error: (err) => {
          this.erro = 'Erro ao excluir aluno.';
          console.error(err);
        }
      });
    }
  }

  novoAluno(): void {
    this.router.navigate(['/alunos/novo']);
  }

  editarAluno(id: number | undefined): void {
    if (!id) return;
    this.router.navigate(['/alunos/editar', id]);
  }

  verNotas(id: number | undefined): void {
    if (!id) return;
    this.router.navigate(['/alunos/notas', id]);
  }
}
