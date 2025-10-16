package com.exemplo.app.model;

import com.exemplo.app.model.enums.GeneroEvento;
import com.exemplo.app.model.enums.StatusEventoADM;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Table
@Entity
@Setter
@Getter
@NoArgsConstructor
public class Evento {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int idEvent;

    private String nomeEvent;
    private LocalDate dataInicio;
    private LocalDateTime horarioInicio;
    private LocalDate dataFim;
    private LocalDateTime horarioFim;

    private String descricaoEvent;
    private String bannerEvent;
    private StatusEventoADM statusADM;
    private GeneroEvento generoEvent;

    private String nomeLocalEvent;
    private Endereco endereco;

    @OneToMany(mappedBy = "evento")
    private List<Ingressos> listaIngressos;

    @ManyToOne
    private Usuario usuario;
}
