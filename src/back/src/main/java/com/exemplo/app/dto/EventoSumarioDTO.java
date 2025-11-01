package com.exemplo.app.dto;

import java.time.LocalDate;
import java.util.List;

import com.exemplo.app.model.enums.StatusEventoADM;

public record EventoSumarioDTO(
    Integer idEvent,
    String nomeEvent,
    LocalDate dataInicio,
    StatusEventoADM statusEventoADM,
    List<IngressoSumarioDTO> ingressos
    
) {
    
}
