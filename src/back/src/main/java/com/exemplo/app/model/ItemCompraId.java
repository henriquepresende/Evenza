// Eu vi falando que a classe ItemCompra utiliza chave primária composta(ItemCompraId), então precisava ser definidade em uma classe separada
package com.exemplo.app.model;

import java.io.Serializable;

import jakarta.persistence.Embeddable;
import lombok.AllArgsConstructor;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Embeddable
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@EqualsAndHashCode
public class ItemCompraId implements Serializable {
    
    private Integer idCompra;
    private Integer idIngr;
}
