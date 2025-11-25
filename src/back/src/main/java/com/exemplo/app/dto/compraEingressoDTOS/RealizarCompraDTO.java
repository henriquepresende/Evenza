package com.exemplo.app.dto.compraEingressoDTOS;

import java.math.BigDecimal;
import java.util.List;

public record RealizarCompraDTO(
        List<ItemCompraDTO> itemsCompra,
        BigDecimal totalCompra
) {
}
