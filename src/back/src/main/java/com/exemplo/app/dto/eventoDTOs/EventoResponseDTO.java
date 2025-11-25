package com.exemplo.app.dto.eventoDTOs;

import com.exemplo.app.dto.compraEingressoDTOS.IngressoDTO;

import java.time.LocalDateTime;
import java.util.List;

public record EventoResponseDTO(
        Integer idEvent,
        String nomeEvent,
        String bannerEvent,
        String descricaoEvent,

        LocalDateTime inicioEvento,
        LocalDateTime fimEvento,

        String nomeLocalEvent,

        List<IngressoDTO> ingressos
) {
}
