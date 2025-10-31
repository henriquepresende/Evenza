package com.exemplo.app.services;

import com.exemplo.app.dto.EventoRegisterDTO;
import com.exemplo.app.model.Evento;
import com.exemplo.app.repositories.EventoRepository;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
public class EventoService {

    private final EventoRepository eventoRepository;

    @Transactional
    public Evento criarEvento(EventoRegisterDTO dto){
        boolean eventoExiste = this.eventoRepository.findByNomeEvent(dto.nomeEvent).isEmpty() && this.eventoRepository.findByDataInicio(dto.dataInicio).isEmpty();

        if (!eventoExiste){
            Evento novoEvento = new Evento();
            novoEvento.setNomeEvent(dto.nomeEvent);
            novoEvento.setBannerEvent(dto.bannerEvent);
            novoEvento.setEndereco(dto.endereco);
            novoEvento.setGeneroEvent(dto.generoEvento);
            novoEvento.setDescricaoEvent(dto.descricaoEvent);
            novoEvento.setDataInicio(dto.dataInicio);
            novoEvento.setDataFim(dto.dataFim);
            novoEvento.setHorarioInicio(dto.horarioInicio);
            novoEvento.setHorarioFim(dto.horarioFim);

            return eventoRepository.save(novoEvento);
        } else
            throw new RuntimeException("Evento já existe");
    }
}
