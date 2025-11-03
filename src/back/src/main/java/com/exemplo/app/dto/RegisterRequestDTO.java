package com.exemplo.app.dto;

public record RegisterRequestDTO(
        String nomeCompleto,
        String cpf,
        String email,
        String telefone,
        String sexo,
        String dataNascimento,
        String senha
) {}
