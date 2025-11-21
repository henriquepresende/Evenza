package com.exemplo.app.dto.eventoDTOs;

import com.exemplo.app.dto.compraEingressoDTOS.IngressoDTO;
import com.exemplo.app.model.Endereco;
import com.exemplo.app.model.enums.GeneroEvento;

import java.time.LocalDateTime;
import java.util.List;

public record EventoRegisterDTO(
        Endereco endereco,
        String nomeEvent,
        String nomeLocalEvent,
        String bannerEvent,
        GeneroEvento generoEvento,
        String descricaoEvent,

        LocalDateTime inicioEvento,
        LocalDateTime fimEvento,

        List<IngressoDTO> ingressos) {


}
