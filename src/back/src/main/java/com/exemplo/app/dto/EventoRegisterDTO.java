package com.exemplo.app.dto;

import com.exemplo.app.model.Endereco;
import com.exemplo.app.model.enums.GeneroEvento;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

public record EventoRegisterDTO(
        Endereco endereco,
        String nomeEvent,
        String nomeLocalEvent,
        String bannerEvent,
        GeneroEvento generoEvento,
        String descricaoEvent,
        LocalDate dataInicio,
        LocalDateTime horarioInicio,
        LocalDate dataFim,
        LocalDateTime horarioFim,

        List<IngressoDTO> ingressos) {


}
