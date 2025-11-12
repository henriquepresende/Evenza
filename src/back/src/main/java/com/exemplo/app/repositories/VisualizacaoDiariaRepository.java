package com.exemplo.app.repositories;

import com.exemplo.app.model.Evento;
import com.exemplo.app.model.VisualizacaoDiariaEvento;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.Optional;

public interface VisualizacaoDiariaRepository extends JpaRepository<VisualizacaoDiariaEvento, Integer> {
    Optional<VisualizacaoDiariaEvento> findByEventoAndData(Evento evento, LocalDate data);
}
