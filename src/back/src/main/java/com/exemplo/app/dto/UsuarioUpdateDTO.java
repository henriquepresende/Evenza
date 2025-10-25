package com.exemplo.app.dto;

import java.time.LocalDate;

public record UsuarioUpdateDTO(
        String nomeCompleto,
        String dataNascimento,
        String cpf,
        char sexo,
        String telefone,
        String email
        ) {
}
