package com.exemplo.app.dto;

import java.math.BigDecimal;

public record ItemCompraDTO(
        Integer idIngresso,
        int quantidadeSolicitada,
        BigDecimal valorUni
) {
}
