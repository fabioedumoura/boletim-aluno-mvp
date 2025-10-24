import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AlunoListaComponent } from './components/aluno-lista/aluno-lista.component';
import { AlunoFormComponent } from './components/aluno-form/aluno-form.component';
import { AlunoNotasComponent } from './components/aluno-notas/aluno-notas.component';
import { AvaliacaoListaComponent } from './components/avaliacao-lista/avaliacao-lista.component';
import { LancamentoNotasComponent } from './components/lancamento-notas/lancamento-notas.component';

@NgModule({
  declarations: [
    AppComponent,
    AlunoListaComponent,
    AlunoFormComponent,
    AlunoNotasComponent,
    AvaliacaoListaComponent,
    LancamentoNotasComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
