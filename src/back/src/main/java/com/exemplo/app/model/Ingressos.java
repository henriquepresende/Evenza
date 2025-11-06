package com.exemplo.app.model;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

import com.exemplo.app.model.enums.StatusIngresso;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Future;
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
    private Integer idIngr;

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
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private StatusIngresso statusIngresso;

    @NotNull
    @Column(columnDefinition = "DATETIME")
    private LocalDateTime inicioIngresso;

    @NotNull
    @Column(columnDefinition = "DATETIME")
    private LocalDateTime fimIngresso;

    @NotNull
    @ManyToOne
    @JoinColumn(name = "evento_id")
    private Evento evento;

    public void realizarCompra(int quantidadeSolicitada){
        if (quantidadeSolicitada <= 0 || quantidadeSolicitada>quantDisponivel){
            throw new RuntimeException("Quantidade Solicitada Indisponível");
        }

        quantVendida+=quantidadeSolicitada;
        quantDisponivel-=quantidadeSolicitada;
    }
}
