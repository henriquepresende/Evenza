package com.exemplo.app.dto.usuarioDTOs;

public record RegisterRequestDTO(
        String nomeCompleto,
        String cpf,
        String email,
        String telefone,
        String sexo,
        String dataNascimento,
        String senha
) {}
