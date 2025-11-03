package com.exemplo.app.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;

import com.exemplo.app.model.enums.StatusEventoADM;

public record MeusEventosCardDTO(
        Integer idEvent,
        String nomeEvent,
        LocalDateTime inicioEvento,
        String bannerEvent,
        StatusEventoADM statusADM

) {

}  

