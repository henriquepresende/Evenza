package com.exemplo.app.dto;

import java.time.LocalDate;

public record VisualizacaoDiariaEventoDTO(
        LocalDate data,
        int contagem
) {
}
