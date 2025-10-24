package com.escola.boletim.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;

@Entity
@Table(name = "avaliacoes")
public class Avaliacao {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @NotBlank(message = "Título é obrigatório")
    @Size(min = 2, max = 100, message = "Título deve ter entre 2 e 100 caracteres")
    private String titulo;
    
    @NotNull(message = "Peso é obrigatório")
    @Min(value = 1, message = "Peso deve ser no mínimo 1")
    @Max(value = 5, message = "Peso deve ser no máximo 5")
    private Integer peso;
    
    private String descricao;
    
    // Construtores
    public Avaliacao() {}
    
    public Avaliacao(String titulo, Integer peso, String descricao) {
        this.titulo = titulo;
        this.peso = peso;
        this.descricao = descricao;
    }
    
    // Getters e Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getTitulo() { return titulo; }
    public void setTitulo(String titulo) { this.titulo = titulo; }
    
    public Integer getPeso() { return peso; }
    public void setPeso(Integer peso) { this.peso = peso; }
    
    public String getDescricao() { return descricao; }
    public void setDescricao(String descricao) { this.descricao = descricao; }
}