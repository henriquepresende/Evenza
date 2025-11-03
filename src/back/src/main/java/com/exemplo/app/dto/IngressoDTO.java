package com.exemplo.app.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

public record IngressoDTO(
        Integer idIngr,
        String nomeIngr,
        int quantDisponivel,
        BigDecimal valorIngr,
        LocalDateTime inicioIngresso,
        LocalDateTime fimIngresso
) {
}
