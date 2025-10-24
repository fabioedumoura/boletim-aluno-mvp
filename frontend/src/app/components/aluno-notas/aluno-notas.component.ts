import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Aluno } from '../../models/aluno.model';
import { Avaliacao } from '../../models/avaliacao.model';
import { LancamentoNota } from '../../models/lancamento-nota.model';
import { AlunoService } from '../../services/aluno.service';
import { AvaliacaoService } from '../../services/avaliacao.service';
import { LancamentoNotaService } from '../../services/lancamento-nota.service';

@Component({
  selector: 'app-aluno-notas',
  templateUrl: './aluno-notas.component.html',
  styleUrls: ['./aluno-notas.component.css']
})
export class AlunoNotasComponent implements OnInit {
  aluno?: Aluno;
  avaliacoes: Avaliacao[] = [];
  lancamentos: LancamentoNota[] = [];
  novasNotas: { [key: number]: number | null } = {};
  erro = '';
  sucesso = '';
  carregando = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private alunoService: AlunoService,
    private avaliacaoService: AvaliacaoService,
    private lancamentoService: LancamentoNotaService
  ) { }

  ngOnInit(): void {
    const alunoId = Number(this.route.snapshot.params['id']);
    if (alunoId) {
      this.carregarDados(alunoId);
    }
  }

  carregarDados(alunoId: number): void {
    this.carregando = true;
    this.erro = '';

    // Carregar aluno
    this.alunoService.buscarPorId(alunoId).subscribe({
      next: (aluno) => {
        this.aluno = aluno;
      },
      error: (err) => {
        this.erro = 'Erro ao carregar dados do aluno.';
        console.error(err);
      }
    });

    // Carregar avaliações
    this.avaliacaoService.listarTodos().subscribe({
      next: (avaliacoes) => {
        this.avaliacoes = avaliacoes;
        // Inicializar campos de nota
        avaliacoes.forEach(av => {
          if (av.id) {
            this.novasNotas[av.id] = null;
          }
        });
      },
      error: (err) => {
        this.erro = 'Erro ao carregar avaliações.';
        console.error(err);
      }
    });

    // Carregar notas do aluno
    this.lancamentoService.buscarPorAluno(alunoId).subscribe({
      next: (lancamentos) => {
        this.lancamentos = lancamentos;
        // Preencher notas existentes
        lancamentos.forEach(lanc => {
          if (lanc.avaliacao.id) {
            this.novasNotas[lanc.avaliacao.id] = lanc.nota;
          }
        });
        this.carregando = false;
      },
      error: (err) => {
        this.erro = 'Erro ao carregar notas.';
        this.carregando = false;
        console.error(err);
      }
    });
  }

  getNotaAvaliacao(avaliacaoId: number): LancamentoNota | undefined {
    return this.lancamentos.find(l => l.avaliacao.id === avaliacaoId);
  }

  salvarNota(avaliacaoId: number): void {
    if (!this.aluno) {
      this.erro = 'Aluno não encontrado.';
      return;
    }

    const nota = this.novasNotas[avaliacaoId];
    
    if (nota === null || nota === undefined) {
      this.erro = 'Por favor, insira uma nota.';
      return;
    }

    if (nota < 0 || nota > 10) {
      this.erro = 'A nota deve estar entre 0 e 10.';
      return;
    }

    const avaliacao = this.avaliacoes.find(a => a.id === avaliacaoId);
    if (!avaliacao) {
      this.erro = 'Avaliação não encontrada.';
      return;
    }

    const lancamentoExistente = this.getNotaAvaliacao(avaliacaoId);

    if (lancamentoExistente && lancamentoExistente.id) {
      // Atualizar nota existente
      lancamentoExistente.nota = nota;
      this.lancamentoService.atualizar(lancamentoExistente.id, lancamentoExistente).subscribe({
        next: () => {
          this.sucesso = `Nota da ${avaliacao.titulo} atualizada com sucesso!`;
          this.carregarDados(this.aluno!.id!);
          setTimeout(() => this.sucesso = '', 3000);
        },
        error: (err) => {
          this.erro = 'Erro ao atualizar nota.';
          console.error(err);
        }
      });
    } else {
      // Criar nova nota
      const novoLancamento: LancamentoNota = {
        aluno: this.aluno,
        avaliacao: avaliacao,
        nota: nota
      };

      this.lancamentoService.criar(novoLancamento).subscribe({
        next: () => {
          this.sucesso = `Nota da ${avaliacao.titulo} lançada com sucesso!`;
          this.carregarDados(this.aluno!.id!);
          setTimeout(() => this.sucesso = '', 3000);
        },
        error: (err) => {
          this.erro = 'Erro ao lançar nota.';
          console.error(err);
        }
      });
    }
  }

  limparNota(avaliacaoId: number): void {
    this.novasNotas[avaliacaoId] = null;
  }

  calcularMedia(): number {
    if (this.lancamentos.length === 0) return 0;
    
    let somaPonderada = 0;
    let somaPesos = 0;

    this.lancamentos.forEach(lanc => {
      const avaliacao = this.avaliacoes.find(a => a.id === lanc.avaliacao.id);
      if (avaliacao) {
        somaPonderada += lanc.nota * avaliacao.peso;
        somaPesos += avaliacao.peso;
      }
    });

    return somaPesos > 0 ? parseFloat((somaPonderada / somaPesos).toFixed(2)) : 0;
  }

  voltarParaLista(): void {
    this.router.navigate(['/alunos']);
  }
}
