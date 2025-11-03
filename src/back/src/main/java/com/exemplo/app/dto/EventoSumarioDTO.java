package com.exemplo.app.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import com.exemplo.app.model.enums.StatusEventoADM;

public record EventoSumarioDTO(
        Integer idEvent,
        String nomeEvent,
        LocalDateTime inicioEvento,
        StatusEventoADM statusEventoADM,
        List<IngressoSumarioDTO> ingressos
    
) {
    
}
