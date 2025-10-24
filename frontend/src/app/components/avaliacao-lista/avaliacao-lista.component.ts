import { Component, OnInit } from '@angular/core';
import { Avaliacao } from '../../models/avaliacao.model';
import { AvaliacaoService } from '../../services/avaliacao.service';

@Component({
  selector: 'app-avaliacao-lista',
  templateUrl: './avaliacao-lista.component.html',
  styleUrls: ['./avaliacao-lista.component.css']
})
export class AvaliacaoListaComponent implements OnInit {
  avaliacoes: Avaliacao[] = [];
  novaAvaliacao: Avaliacao = { titulo: '', peso: 1 };
  editandoId?: number;
  erro = '';
  sucesso = '';
  carregando = false;

  constructor(private avaliacaoService: AvaliacaoService) { }

  ngOnInit(): void {
    this.carregarAvaliacoes();
  }

  carregarAvaliacoes(): void {
    this.carregando = true;
    this.avaliacaoService.listarTodos().subscribe({
      next: (data) => {
        this.avaliacoes = data;
        this.carregando = false;
      },
      error: (err) => {
        this.erro = 'Erro ao carregar avaliações.';
        this.carregando = false;
        console.error(err);
      }
    });
  }

  salvar(): void {
    if (!this.novaAvaliacao.titulo || this.novaAvaliacao.peso < 1) {
      this.erro = 'Preencha todos os campos corretamente.';
      return;
    }
    if (this.novaAvaliacao.peso < 1 || this.novaAvaliacao.peso > 5) {
      alert('Peso deve ser entre 1 e 5!');
      return;
    }

    this.avaliacaoService.criar(this.novaAvaliacao).subscribe({
      next: () => {
        this.sucesso = 'Avaliação criada com sucesso!';
        this.novaAvaliacao = { titulo: '', peso: 1 };
        this.carregarAvaliacoes();
        setTimeout(() => this.sucesso = '', 3000);
      },
      error: (err) => {
        this.erro = 'Erro ao criar avaliação.';
        console.error(err);
      }
    });
  }

  deletar(id: number | undefined): void {
    if (!id) return;

    if (confirm('Deseja realmente excluir esta avaliação?')) {
      this.avaliacaoService.deletar(id).subscribe({
        next: () => {
          this.sucesso = 'Avaliação excluída com sucesso!';
          this.carregarAvaliacoes();
          setTimeout(() => this.sucesso = '', 3000);
        },
        error: (err) => {
          this.erro = 'Erro ao excluir avaliação.';
          console.error(err);
        }
      });
    }
  }
}
