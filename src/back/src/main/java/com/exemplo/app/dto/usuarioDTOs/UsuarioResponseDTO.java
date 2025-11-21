package com.exemplo.app.dto.usuarioDTOs;

public record UsuarioResponseDTO(
    int codigoUsuario,
    String nomeCompleto,
    String email,
    String cpf,
    String telefone,
    String dataNascimento,
    String sexo,
    String fotoPerfil
) {}
