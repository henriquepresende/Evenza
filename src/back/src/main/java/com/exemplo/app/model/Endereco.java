package com.exemplo.app.model;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

@Embeddable
@NoArgsConstructor
@AllArgsConstructor
@Setter
@Getter
public class Endereco {

    @NotBlank
    @Size(max = 9)
    @Column(length = 9, nullable = false)
    private String cep;

    @NotBlank
    @Size(max = 100)
    @Column(length = 100, nullable = false)
    private String rua;

    @NotBlank
    @Size(max = 10)
    @Column(length = 10, nullable = false)
    private String numero;

    @NotBlank
    @Size(max = 60)
    @Column(length = 60, nullable = false)
    private String bairro;

    @Size(max = 60)
    @Column(length = 60, nullable = false)
    private String complemento;

    @NotBlank
    @Size(max = 60)
    @Column(length = 60, nullable = false)
    private String cidade;

    @NotBlank
    @Size(max = 2)
    @Column(length = 2, nullable = false)
    private String uf;

    @Column(precision = 10, scale = 8)
    private BigDecimal latitude;

    @Column(precision = 10, scale = 8)
    private BigDecimal longitude;


}
