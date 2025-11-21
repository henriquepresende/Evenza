package com.exemplo.app.dto.eventoDTOs;

import java.time.LocalDate;

public record VisualizacaoDiariaEventoDTO(
        LocalDate data,
        int contagem
) {
}
