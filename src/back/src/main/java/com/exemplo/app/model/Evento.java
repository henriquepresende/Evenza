package com.exemplo.app.model;

import com.exemplo.app.model.enums.GeneroEvento;
import com.exemplo.app.model.enums.StatusEventoADM;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Embedded;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.Lob;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Past;
import jakarta.validation.constraints.Size;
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
    private Integer idEvent;

    @NotBlank
    @Size(max = 100)
    @Column(nullable = false, length = 100)
    private String nomeEvent;

    @Column(columnDefinition = "DATETIME")
    private LocalDateTime inicioEvento;

    @Column(columnDefinition = "DATETIME")
    private LocalDateTime fimEvento;

    @NotBlank
    @Lob
    @Column(nullable = false, columnDefinition = "TEXT")
    private String descricaoEvent;

    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String bannerEvent;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private StatusEventoADM statusADM;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private GeneroEvento generoEvent;

    @NotBlank
    @Size(max = 100)
    @Column(nullable = false, length = 100)
    private String nomeLocalEvent;

    @Embedded
    @NotNull(message = "O endereço não pode ser nulo.")
    private Endereco endereco;

    @OneToMany(mappedBy = "evento",cascade = CascadeType.ALL, fetch = FetchType.LAZY, orphanRemoval = true)
    private List<Ingressos> listaIngressos;

    @ManyToOne
    @JoinColumn(name = "usuario_id", nullable = false)
    private Usuario usuario;

    @OneToMany(mappedBy = "evento", cascade = CascadeType.ALL, fetch = FetchType.LAZY, orphanRemoval = true)
    private List<VisualizacaoDiariaEvento> visualizacoesDiarias;

    private int quantidadeDeViews;

    @OneToOne(cascade = CascadeType.ALL)
    @JoinColumn(name = "id_chat", unique = true)
    private ChatEvento chatEvento;

    public void adicionarVisualizacao(){
        quantidadeDeViews+=1;
    }
}
