package com.exemplo.app.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

public record EventoResponseDTO(
        Integer idEvent,
        String nomeEvent,
        String bannerEvent,
        String descricaoEvent,
        LocalDate dataInicio,
        LocalDateTime horarioInicio,
        LocalDate dataFim,
        LocalDateTime horarioFim,
        String nomeLocalEvent,

        List<IngressoDTO> ingressos
) {
}
