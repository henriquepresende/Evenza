package com.exemplo.app.dto;

import com.exemplo.app.model.enums.StatusIngresso;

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
        LocalDateTime fimIngresso,
        StatusIngresso statusIngresso
) {
}
