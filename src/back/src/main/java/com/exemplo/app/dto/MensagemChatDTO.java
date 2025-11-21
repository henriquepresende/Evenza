package com.exemplo.app.dto;

public record MensagemChatDTO(
        Integer idEvento,
        Integer idUsuario,
        String nomeUsuario,
        String mensagem,
        String horario,
        Integer idComentarioPai // Novo campo: se for null, é comentário raiz. Se tiver ID, é resposta.
) {
}
