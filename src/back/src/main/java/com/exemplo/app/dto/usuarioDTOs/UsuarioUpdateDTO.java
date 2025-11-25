package com.exemplo.app.dto.usuarioDTOs;

public record UsuarioUpdateDTO(
        String nomeCompleto,
        String dataNascimento,
        String sexo,
        String telefone,
        String email
        ) {
}
