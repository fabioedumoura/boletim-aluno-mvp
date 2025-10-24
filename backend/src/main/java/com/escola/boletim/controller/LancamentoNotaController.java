package com.escola.boletim.controller;

import com.escola.boletim.model.LancamentoNota;
import com.escola.boletim.repository.LancamentoNotaRepository;
import com.escola.boletim.repository.AlunoRepository;
import com.escola.boletim.repository.AvaliacaoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/lancamentos-notas")
@CrossOrigin(origins = "http://localhost:4200")
public class LancamentoNotaController {

    @Autowired
    private LancamentoNotaRepository lancamentoNotaRepository;
    
    @Autowired
    private AlunoRepository alunoRepository;
    
    @Autowired
    private AvaliacaoRepository avaliacaoRepository;

    @GetMapping
    public List<LancamentoNota> listarTodos() {
        return lancamentoNotaRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<LancamentoNota> buscarPorId(@PathVariable Long id) {
        Optional<LancamentoNota> lancamento = lancamentoNotaRepository.findById(id);
        return lancamento.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/aluno/{alunoId}")
    public List<LancamentoNota> buscarPorAluno(@PathVariable Long alunoId) {
        return lancamentoNotaRepository.findByAlunoId(alunoId);
    }

    @PostMapping
    public ResponseEntity<LancamentoNota> criar(@Valid @RequestBody LancamentoNota lancamento) {
        // Verificar se aluno e avaliação existem
        if (!alunoRepository.existsById(lancamento.getAluno().getId())) {
            return ResponseEntity.badRequest().build();
        }
        if (!avaliacaoRepository.existsById(lancamento.getAvaliacao().getId())) {
            return ResponseEntity.badRequest().build();
        }
        
        // Verificar se já existe lançamento para este aluno e avaliação
        Optional<LancamentoNota> existente = lancamentoNotaRepository
                .findByAlunoIdAndAvaliacaoId(lancamento.getAluno().getId(), lancamento.getAvaliacao().getId());
        
        if (existente.isPresent()) {
            // Atualizar nota existente
            existente.get().setNota(lancamento.getNota());
            LancamentoNota atualizado = lancamentoNotaRepository.save(existente.get());
            return ResponseEntity.ok(atualizado);
        } else {
            // Criar novo lançamento
            LancamentoNota novoLancamento = lancamentoNotaRepository.save(lancamento);
            return ResponseEntity.ok(novoLancamento);
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<LancamentoNota> atualizar(@PathVariable Long id, @Valid @RequestBody LancamentoNota lancamento) {
        if (!lancamentoNotaRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        lancamento.setId(id);
        LancamentoNota lancamentoAtualizado = lancamentoNotaRepository.save(lancamento);
        return ResponseEntity.ok(lancamentoAtualizado);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable Long id) {
        if (!lancamentoNotaRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        lancamentoNotaRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}