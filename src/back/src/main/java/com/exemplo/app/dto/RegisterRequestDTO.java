package com.exemplo.app.dto;

public record RegisterRequestDTO(
        String nomeCompleto,
        String cpf,
        String email,
        String telefone,
        char sexo,
        String dataNascimento,
        String senha
) {}
