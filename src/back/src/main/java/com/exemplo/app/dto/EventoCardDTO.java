package com.exemplo.app.dto;

import java.time.LocalDate;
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
        String preco
) {
}
