package com.exemplo.app.dto.eventoDTOs;

import com.exemplo.app.model.enums.StatusEventoADM;

import java.time.LocalDateTime;

public record EventoCardDTO(

        Integer idEvent,
        String nomeEvent,
        LocalDateTime inicioEvento,
        String nomeLocalEvent,
        String bannerEvent,
        String cidade,
        String uf,
        String categoria,
        String preco,
        StatusEventoADM statusEventoADM
) {
}
