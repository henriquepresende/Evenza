package com.exemplo.app.dto.eventoDTOs;

import java.math.BigDecimal;

public record EventoMapaDTO(
        Integer id,
        String nomeEvent,
        String bannerEvent,
        BigDecimal latitude,
        BigDecimal longitude
) {
}
