package com.exemplo.app.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "visualizacoes_diarias")
@Getter
@Setter
@NoArgsConstructor
public class VisualizacaoDiariaEvento {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "evento_id", nullable = false)
    private Evento evento;

    @Column(nullable = false, columnDefinition = "DATETIME")
    private LocalDate data;

    @Column(nullable = false)
    private int contagem;

    public VisualizacaoDiariaEvento(Evento evento, LocalDate data, int contagem) {
        this.evento = evento;
        this.data = data;
        this.contagem = contagem;
    }

    public void incrementarContagem() {
        this.contagem += 1;
    }
}
