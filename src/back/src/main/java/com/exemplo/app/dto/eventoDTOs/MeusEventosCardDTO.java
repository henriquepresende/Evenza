package com.exemplo.app.dto.eventoDTOs;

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

