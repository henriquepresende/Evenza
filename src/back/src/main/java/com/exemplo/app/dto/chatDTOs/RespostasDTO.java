package com.exemplo.app.dto.chatDTOs;

import java.time.LocalDateTime;

public record RespostasDTO(
        Integer idResposta,
        Integer idUsuario,
        String nomeUsuario,
        String mensagem,
        LocalDateTime horario
) {
}
