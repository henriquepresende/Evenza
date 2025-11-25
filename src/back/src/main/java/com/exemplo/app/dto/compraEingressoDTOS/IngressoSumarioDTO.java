package com.exemplo.app.dto.compraEingressoDTOS;

import com.exemplo.app.model.enums.StatusIngresso;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record IngressoSumarioDTO(
    Integer idIngr,
    String nomeIngr,
    int quantDisponivel,
    int quantVendida,
    BigDecimal valorIngr,
    LocalDateTime inicioIngresso,
    LocalDateTime fimIngresso,
    StatusIngresso statusIngresso

) {

}

