package com.escola.boletim.repository;

import com.escola.boletim.model.LancamentoNota;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface LancamentoNotaRepository extends JpaRepository<LancamentoNota, Long> {
    
    List<LancamentoNota> findByAlunoId(Long alunoId);
    
    Optional<LancamentoNota> findByAlunoIdAndAvaliacaoId(Long alunoId, Long avaliacaoId);
}