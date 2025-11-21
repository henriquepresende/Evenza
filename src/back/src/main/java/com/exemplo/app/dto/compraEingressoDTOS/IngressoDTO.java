package com.exemplo.app.dto.compraEingressoDTOS;

import com.exemplo.app.model.enums.StatusIngresso;

import java.math.BigDecimal;
import java.time.LocalDateTime;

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
