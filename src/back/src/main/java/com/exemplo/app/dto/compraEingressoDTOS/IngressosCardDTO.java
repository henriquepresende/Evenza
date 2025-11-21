package com.exemplo.app.dto.compraEingressoDTOS;

import com.exemplo.app.model.Endereco;

import java.time.LocalDateTime;

public record IngressosCardDTO(
        String NomeEvent,
        String BannerEvent,
        String nomeIngresso,
        Double precoIngresso,
        Integer quantComprada,
        LocalDateTime dataEvent,
        Endereco enderecoEvent
) {
}
