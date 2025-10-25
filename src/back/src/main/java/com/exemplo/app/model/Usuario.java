package com.exemplo.app.model;

import jakarta.persistence.Column;
import jakarta.persistence.Embedded;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PastOrPresent;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

import java.time.LocalDate;
import java.util.List;

@Table
@Entity
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@ToString(exclude = {"eventos", "compras"})
@EqualsAndHashCode()
public class Usuario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Setter(AccessLevel.NONE)
    private int codigoUsuario;

    @NotBlank
    private String cpf;

    @Email
    private String email;

    @NotBlank
    private String senhaHash;

    @NotBlank
    private String nome;

    @NotBlank
    private String sobrenome;

    private char sexo;

    @PastOrPresent
    LocalDate dataNascimento;

    @NotBlank
    String telefone;

    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String fotoPerfil;

    @OneToMany(mappedBy = "usuario")
    private List<Evento> eventos;

    @OneToMany(mappedBy = "usuario")
    private List<Compra> compras;

    public String getNomeCompleto(){
        return nome + " " + sobrenome;
    }

}
