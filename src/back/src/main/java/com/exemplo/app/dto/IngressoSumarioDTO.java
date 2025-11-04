package com.exemplo.app.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record IngressoSumarioDTO(
    Integer idIngr,
    String nomeIngr,
    int quantDisponivel,
    int quantVendida,
    BigDecimal valorIngr,
    LocalDateTime inicioIngresso,
    LocalDateTime fimIngresso

) {

}

