import { Component, OnInit } from '@angular/core';
import { Aluno } from '../../models/aluno.model';
import { Avaliacao } from '../../models/avaliacao.model';
import { LancamentoNota } from '../../models/lancamento-nota.model';
import { AlunoService } from '../../services/aluno.service';
import { AvaliacaoService } from '../../services/avaliacao.service';
import { LancamentoNotaService } from '../../services/lancamento-nota.service';

interface NotaAluno {
  alunoId: number;
  avaliacaoId: number;
  nota: number | null;
  lancamentoId?: number;
}

@Component({
  selector: 'app-lancamento-notas',
  templateUrl: './lancamento-notas.component.html',
  styleUrls: ['./lancamento-notas.component.css']
})
export class LancamentoNotasComponent implements OnInit {
  alunos: Aluno[] = [];
  avaliacoes: Avaliacao[] = [];
  lancamentos: LancamentoNota[] = [];
  notasGrid: { [key: string]: NotaAluno } = {};
  carregando = false;
  salvando = false;
  erro = '';
  sucesso = '';

  constructor(
    private alunoService: AlunoService,
    private avaliacaoService: AvaliacaoService,
    private lancamentoService: LancamentoNotaService
  ) { }

  ngOnInit(): void {
    this.carregarDados();
  }

  carregarDados(): void {
    this.carregando = true;
    this.erro = '';

    // Carregar alunos
    this.alunoService.listarTodos().subscribe({
      next: (alunos) => {
        this.alunos = alunos;
        this.inicializarGrid();
      },
      error: (err) => {
        this.erro = 'Erro ao carregar alunos.';
        console.error(err);
      }
    });

    // Carregar avaliações
    this.avaliacaoService.listarTodos().subscribe({
      next: (avaliacoes) => {
        this.avaliacoes = avaliacoes;
        this.inicializarGrid();
      },
      error: (err) => {
        this.erro = 'Erro ao carregar avaliações.';
        console.error(err);
      }
    });

    // Carregar lançamentos existentes
    this.lancamentoService.listarTodos().subscribe({
      next: (lancamentos) => {
        this.lancamentos = lancamentos;
        this.preencherNotasExistentes();
        this.carregando = false;
      },
      error: (err) => {
        this.erro = 'Erro ao carregar notas.';
        this.carregando = false;
        console.error(err);
      }
    });
  }

  inicializarGrid(): void {
    this.alunos.forEach(aluno => {
      this.avaliacoes.forEach(avaliacao => {
        const key = this.getKey(aluno.id!, avaliacao.id!);
        if (!this.notasGrid[key]) {
          this.notasGrid[key] = {
            alunoId: aluno.id!,
            avaliacaoId: avaliacao.id!,
            nota: null
          };
        }
      });
    });
  }

  preencherNotasExistentes(): void {
    this.lancamentos.forEach(lanc => {
      const key = this.getKey(lanc.aluno.id!, lanc.avaliacao.id!);
      this.notasGrid[key] = {
        alunoId: lanc.aluno.id!,
        avaliacaoId: lanc.avaliacao.id!,
        nota: lanc.nota,
        lancamentoId: lanc.id
      };
    });
  }

  getKey(alunoId: number, avaliacaoId: number): string {
    return `${alunoId}_${avaliacaoId}`;
  }

  getNota(alunoId: number, avaliacaoId: number): number | null {
    const key = this.getKey(alunoId, avaliacaoId);
    return this.notasGrid[key]?.nota ?? null;
  }

  setNota(alunoId: number, avaliacaoId: number, nota: number | null): void {
    const key = this.getKey(alunoId, avaliacaoId);
    if (this.notasGrid[key]) {
      this.notasGrid[key].nota = nota;
    }
  }

  calcularMedia(alunoId: number): number {
    let somaPonderada = 0;
    let somaPesos = 0;

    this.avaliacoes.forEach(av => {
      const nota = this.getNota(alunoId, av.id!);
      if (nota !== null && nota !== undefined) {
        somaPonderada += nota * av.peso;
        somaPesos += av.peso;
      }
    });

    return somaPesos > 0 ? parseFloat((somaPonderada / somaPesos).toFixed(2)) : 0;
  }

  validarNota(event: any, alunoId: number, avaliacaoId: number): void {
    let valor = parseFloat(event.target.value);
    
    if (isNaN(valor)) {
      this.setNota(alunoId, avaliacaoId, null);
      return;
    }

    if (valor < 0) valor = 0;
    if (valor > 10) valor = 10;

    this.setNota(alunoId, avaliacaoId, valor);
    event.target.value = valor;
  }

  salvarTodasNotas(): void {
    this.salvando = true;
    this.erro = '';
    this.sucesso = '';

    const promises: Promise<any>[] = [];

    Object.values(this.notasGrid).forEach(item => {
      if (item.nota !== null && item.nota !== undefined) {
        const aluno = this.alunos.find(a => a.id === item.alunoId);
        const avaliacao = this.avaliacoes.find(a => a.id === item.avaliacaoId);

        if (aluno && avaliacao) {
          const lancamento: LancamentoNota = {
            id: item.lancamentoId,
            aluno: aluno,
            avaliacao: avaliacao,
            nota: item.nota
          };

          const promise = item.lancamentoId
            ? this.lancamentoService.atualizar(item.lancamentoId, lancamento).toPromise()
            : this.lancamentoService.criar(lancamento).toPromise();

          promises.push(promise);
        }
      }
    });

    Promise.all(promises)
      .then(() => {
        this.sucesso = '✅ Todas as notas foram salvas com sucesso!';
        this.carregarDados();
        setTimeout(() => this.sucesso = '', 5000);
        this.salvando = false;
      })
      .catch((err) => {
        this.erro = '❌ Erro ao salvar algumas notas.';
        console.error(err);
        this.salvando = false;
      });
  }
}
