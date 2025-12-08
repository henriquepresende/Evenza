package com.exemplo.app.dto.chatDTOs;

import com.exemplo.app.model.enums.TipoAcaoComentario;

public record MensagemChatDTO(
        Integer idComentario,
        Integer idEvento,
        Integer idUsuario,
        String nomeUsuario,
        String mensagem,
        Integer idComentarioPai,
        TipoAcaoComentario acao
) {
}
