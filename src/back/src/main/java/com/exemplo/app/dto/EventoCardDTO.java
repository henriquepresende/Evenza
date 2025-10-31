package com.exemplo.app.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;

public record EventoCardDTO(

        Integer idEvent,
        String nomeEvent,
        LocalDate dataIncio,
        LocalDateTime horarioIncio,
        String nomeLocalEvent,
        String bannerEvent,
        String cidade,
        String uf

) {
}
