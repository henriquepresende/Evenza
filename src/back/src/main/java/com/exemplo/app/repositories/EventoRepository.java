package com.exemplo.app.repositories;

import com.exemplo.app.model.Evento;
import com.exemplo.app.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface EventoRepository extends JpaRepository<Evento, Integer> {
    Optional<Evento> findByNomeEventAndDataInicioAndNomeLocalEvent(String nomeEvent, LocalDate dataInicio, String nomeLocalEvent);
    List<Evento> findAllByUsuario(Usuario usuario);
}
