import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AlunoListaComponent } from './components/aluno-lista/aluno-lista.component';
import { AlunoFormComponent } from './components/aluno-form/aluno-form.component';
import { AlunoNotasComponent } from './components/aluno-notas/aluno-notas.component';
import { AvaliacaoListaComponent } from './components/avaliacao-lista/avaliacao-lista.component';
import { LancamentoNotasComponent } from './components/lancamento-notas/lancamento-notas.component';

const routes: Routes = [
  { path: '', redirectTo: '/lancamento-notas', pathMatch: 'full' },
  { path: 'alunos', component: AlunoListaComponent },
  { path: 'alunos/novo', component: AlunoFormComponent },
  { path: 'alunos/editar/:id', component: AlunoFormComponent },
  { path: 'alunos/notas/:id', component: AlunoNotasComponent },
  { path: 'avaliacoes', component: AvaliacaoListaComponent },
  { path: 'lancamento-notas', component: LancamentoNotasComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
