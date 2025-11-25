package com.exemplo.app.dto.chatDTOs;

import java.time.LocalDateTime;
import java.util.List;

public record ChatCompletoDTO(
        Integer idComentario,
        Integer idUsuario,
        String nomeUsuario,
        String mensagem,
        LocalDateTime horario,
        List<RespostasDTO> respostas
) {
}
