package com.exemplo.app.repositories;

import com.exemplo.app.model.Ingressos;
import com.exemplo.app.model.enums.StatusIngresso;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;

public interface IngressoRepository extends JpaRepository<Ingressos, Integer> {
    List<Ingressos> findAllByStatusIngressoAndInicioIngressoBefore(StatusIngresso statusIngresso, LocalDateTime time);
    List<Ingressos> findAllByStatusIngressoAndFimIngressoBefore(StatusIngresso statusIngresso, LocalDateTime time);
    List<Ingressos> findAllByStatusIngressoAndQuantDisponivel(StatusIngresso statusIngresso, int quant);
}
