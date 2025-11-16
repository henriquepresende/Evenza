package com.exemplo.app.model;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import jakarta.persistence.*;
import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.NotNull;
import lombok.*;

@Table(name = "compra")
@Entity
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@ToString
@EqualsAndHashCode(of = "idCompra")
public class Compra {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer idCompra;

    @NotNull
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "usuario_id", referencedColumnName = "codigoUsuario", nullable = false)
    private Usuario usuario;

    @NotNull
    private BigDecimal valorTotCompra;

    @NotNull
    @Column(columnDefinition = "DATETIME")
    private LocalDateTime dataCompra;

    // INICIALIZAÇÃO DIRETA DA LISTA AQUI:
    @OneToMany(mappedBy = "compra", cascade = CascadeType.ALL, fetch = FetchType.LAZY, orphanRemoval = true)
    private List<ItemCompra> itens = new ArrayList<>(); 
}