import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Aluno } from '../../models/aluno.model';
import { AlunoService } from '../../services/aluno.service';

@Component({
  selector: 'app-aluno-form',
  templateUrl: './aluno-form.component.html',
  styleUrls: ['./aluno-form.component.css']
})
export class AlunoFormComponent implements OnInit {
  alunoForm: FormGroup;
  isEdicao = false;
  alunoId?: number;
  erro = '';
  sucesso = '';

  constructor(
    private fb: FormBuilder,
    private alunoService: AlunoService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.alunoForm = this.fb.group({
      nome: ['', [Validators.required, Validators.minLength(3)]],
      matricula: ['', [Validators.required]],
      dataNascimento: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  ngOnInit(): void {
    this.alunoId = this.route.snapshot.params['id'];
    
    if (this.alunoId) {
      this.isEdicao = true;
      this.carregarAluno(this.alunoId);
    }
  }

  carregarAluno(id: number): void {
    this.alunoService.buscarPorId(id).subscribe({
      next: (aluno) => {
        this.alunoForm.patchValue({
          nome: aluno.nome,
          matricula: aluno.matricula,
          dataNascimento: aluno.dataNascimento,
          email: aluno.email
        });
      },
      error: (err) => {
        this.erro = 'Erro ao carregar dados do aluno.';
        console.error(err);
      }
    });
  }

  salvar(): void {
    if (this.alunoForm.invalid) {
      this.erro = 'Por favor, preencha todos os campos corretamente.';
      return;
    }

    const aluno: Aluno = this.alunoForm.value;

    if (this.isEdicao && this.alunoId) {
      this.alunoService.atualizar(this.alunoId, aluno).subscribe({
        next: () => {
          this.sucesso = 'Aluno atualizado com sucesso!';
          setTimeout(() => this.voltarParaLista(), 1500);
        },
        error: (err) => {
          this.erro = 'Erro ao atualizar aluno.';
          console.error(err);
        }
      });
    } else {
      this.alunoService.criar(aluno).subscribe({
        next: () => {
          this.sucesso = 'Aluno cadastrado com sucesso!';
          setTimeout(() => this.voltarParaLista(), 1500);
        },
        error: (err) => {
          this.erro = 'Erro ao cadastrar aluno.';
          console.error(err);
        }
      });
    }
  }

  voltarParaLista(): void {
    this.router.navigate(['/alunos']);
  }
}
