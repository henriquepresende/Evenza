package com.exemplo.app.dto;

public record UsuarioResponseDTO(
    int codigoUsuario,
    String nomeCompleto,
    String email,
    String cpf,
    String telefone,
    String dataNascimento,
    char sexo,
    String fotoPerfil
) {}
