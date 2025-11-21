package com.exemplo.app.dto.eventoDTOs;

import java.time.LocalDate;

public record VendaCronologicaDTO(
        LocalDate data,
        Long totalVendido
) {
}
