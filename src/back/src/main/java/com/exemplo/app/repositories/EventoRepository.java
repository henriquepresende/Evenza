package com.exemplo.app.repositories;

import com.exemplo.app.model.Evento;
import com.exemplo.app.model.Usuario;
import com.exemplo.app.model.enums.StatusEventoADM;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface EventoRepository extends JpaRepository<Evento, Integer> {
    Optional<Evento> findByNomeEventAndInicioEventoAndNomeLocalEvent(String nomeEvent, LocalDateTime inicioEvento, String nomeLocalEvent);
    List<Evento> findAllByUsuario(Usuario usuario);

    List<Evento> findAllByStatusADMAndInicioEventoBefore(StatusEventoADM statusADM, LocalDateTime time);
    List<Evento> findAllByStatusADMAndFimEventoBefore(StatusEventoADM statusADM, LocalDateTime time);
    List<Evento> findAllByStatusADM(StatusEventoADM statusEventoADM);
    List<Evento> findAllByInicioEventoBetween(LocalDateTime dataInicio, LocalDateTime dataFim);
    List<Evento> findAllByStatusADMIn(List<StatusEventoADM> statusEvento);
}
