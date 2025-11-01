package com.exemplo.app.dto;

import java.math.BigDecimal;

public record IngressoSumarioDTO(
    Integer idIngr,
    String nomeIngr,
    int quantDisponivel,
    int quantVendida,
    BigDecimal valorIngr

) {

}

