package com.exemplo.app.model;

import java.math.BigDecimal;

import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.MapsId;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Table(name = "item_compra")
@Entity
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class ItemCompra {
    
    @EmbeddedId
    private ItemCompraId id;

    @ManyToOne
    @MapsId("idCompra")
    @JoinColumn(name = "id_compra")
    private Compra compra;

    @ManyToOne
    @MapsId("idIngr")
    @JoinColumn(name = "id_ingr")
    private Ingressos ingresso;

    @NotNull
    @Positive
    private int quantItem;

    @NotNull
    @Positive
    private BigDecimal valorItem;
}
