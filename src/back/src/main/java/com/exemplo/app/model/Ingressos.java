package com.exemplo.app.model;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Table(name = "ingresso")
@Entity
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@ToString
@EqualsAndHashCode(of = "idIngr")
public class Ingressos {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int idIngr;

    @NotBlank
    private String nomeIngr;

    @NotNull
    @Positive
    private int quantDisponivel;

    private int quantVendida;

    @NotNull
    @Positive
    private BigDecimal valorIngr;

    @NotNull
    @FutureOrPresent
    private LocalDate dataIniVenda;

    @NotNull
    private LocalTime horaIniVenda;

    @NotNull
    @FutureOrPresent
    private LocalDate dataFimVenda;

    @NotNull
    private LocalTime horaFimVenda;

    @NotNull
    @ManyToOne
    private Evento evento;
    
}
