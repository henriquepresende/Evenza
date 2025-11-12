package com.exemplo.app.dto;

import java.time.LocalDate;

public record VendaCronologicaDTO(
        LocalDate data,
        Long totalVendido
) {
}
