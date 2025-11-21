package com.exemplo.app.dto.compraEingressoDTOS;

public record ItemCompraDTO(
        Integer idIngresso,
        int quantidadeSolicitada,
        Double valorUni
) {
}
