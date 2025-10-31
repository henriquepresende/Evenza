package com.exemplo.app.services;

import com.exemplo.app.dto.EventoCardDTO;
import com.exemplo.app.dto.EventoRegisterDTO;
import com.exemplo.app.model.Evento;
import com.exemplo.app.model.Usuario;
import com.exemplo.app.model.enums.StatusEventoADM;
import com.exemplo.app.repositories.EventoRepository;
import com.exemplo.app.repositories.UsuarioRepository;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@AllArgsConstructor
public class EventoService {

    private final EventoRepository eventoRepository;
    private final UsuarioRepository usuarioRepository;

    @Transactional
    public Evento criarEvento(EventoRegisterDTO dto, Usuario usuarioLogado){
        Optional<Evento> eventoExistente = this.eventoRepository
                .findByNomeEventAndDataInicioAndNomeLocalEvent(dto.nomeEvent, dto.dataInicio, dto.nomeLocalEvent);

        if (eventoExistente.isPresent()){
            throw new RuntimeException("Um evento com este nome, data e local já existe.");
        }

            Evento novoEvento = new Evento();
            novoEvento.setNomeEvent(dto.nomeEvent);
            novoEvento.setBannerEvent(dto.bannerEvent);
            novoEvento.setNomeLocalEvent(dto.nomeLocalEvent);
            novoEvento.setEndereco(dto.endereco);
            novoEvento.setGeneroEvent(dto.generoEvento);
            novoEvento.setDescricaoEvent(dto.descricaoEvent);
            novoEvento.setDataInicio(dto.dataInicio);
            novoEvento.setDataFim(dto.dataFim);
            novoEvento.setHorarioInicio(dto.horarioInicio);
            novoEvento.setHorarioFim(dto.horarioFim);
            novoEvento.setStatusADM(StatusEventoADM.ATIVO);
            novoEvento.setUsuario(usuarioLogado);

            return eventoRepository.save(novoEvento);

    }

    public List<EventoCardDTO> listarTodosEventos(){
        List<Evento> eventos = eventoRepository.findAll();

        return eventos.stream()
                .map(evento -> new EventoCardDTO(
                        evento.getIdEvent(),
                        evento.getNomeEvent(),
                        evento.getDataInicio(),
                        evento.getHorarioInicio(),
                        evento.getNomeLocalEvent(),
                        evento.getBannerEvent(),evento.getEndereco().getCidade(),
                        evento.getEndereco().getUf()
                ))
                .collect(Collectors.toList());
    }
}
