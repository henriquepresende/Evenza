package com.exemplo.app.model;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Embedded;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Past;
import jakarta.validation.constraints.PastOrPresent;
import jakarta.validation.constraints.Size;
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
    private Integer codigoUsuario;

    @NotBlank
    @Size(max = 11)
    @Column(nullable = false,unique = true,length = 11, columnDefinition = "CHAR(11)")
    private String cpf;

    @Email
    @Size(max = 254)
    @Column(nullable = false, unique = true, length = 254)
    private String email;

    @NotBlank
    @Size(min = 8, max = 200)
    @Column(nullable = false, length = 200)
    private String senhaHash;

    @NotBlank
    @Size(max=100)
    @Column(nullable = false,length = 100)
    private String nome;

    @NotBlank
    @Size(max=100)
    @Column(nullable = false,length = 100)
    private String sobrenome;

    @Size(max = 1)
    @Column(length = 1)
    private String sexo;

    @Past
    @Column(columnDefinition = "DATE")
    LocalDate dataNascimento;

    @NotBlank
    @Size(max = 20)
    @Column(length = 20, nullable = false)
    String telefone;

    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String fotoPerfil;

    @OneToMany(mappedBy = "usuario", fetch = FetchType.LAZY,cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Evento> eventos;

    @OneToMany(mappedBy = "usuario", fetch = FetchType.LAZY, cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Compra> compras;

    public String getNomeCompleto(){
        return nome + " " + sobrenome;
    }

}
