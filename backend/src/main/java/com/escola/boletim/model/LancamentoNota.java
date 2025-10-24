package com.escola.boletim.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;

@Entity
@Table(name = "lancamentos_notas")
public class LancamentoNota {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "aluno_id", nullable = false)
    private Aluno aluno;
    
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "avaliacao_id", nullable = false)
    private Avaliacao avaliacao;
    
    @NotNull(message = "Nota é obrigatória")
    @DecimalMin(value = "0.0", message = "Nota deve ser no mínimo 0")
    @DecimalMax(value = "10.0", message = "Nota deve ser no máximo 10")
    private Double nota;
    
    // Construtores
    public LancamentoNota() {}
    
    public LancamentoNota(Aluno aluno, Avaliacao avaliacao, Double nota) {
        this.aluno = aluno;
        this.avaliacao = avaliacao;
        this.nota = nota;
    }
    
    // Getters e Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public Aluno getAluno() { return aluno; }
    public void setAluno(Aluno aluno) { this.aluno = aluno; }
    
    public Avaliacao getAvaliacao() { return avaliacao; }
    public void setAvaliacao(Avaliacao avaliacao) { this.avaliacao = avaliacao; }
    
    public Double getNota() { return nota; }
    public void setNota(Double nota) { this.nota = nota; }
}