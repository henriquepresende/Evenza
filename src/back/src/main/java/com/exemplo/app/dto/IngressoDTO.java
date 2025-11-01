package com.exemplo.app.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;

public record IngressoDTO(
        Integer idIngr,
        String nomeIngr,
        int quantDisponivel,
        BigDecimal valorIngr,
        LocalDate dataIniVenda,
        LocalTime horaIniVenda,
        LocalDate dataFimVenda,
        LocalTime horaFimVenda
) {
}
