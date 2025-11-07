package com.exemplo.app.services;

import com.exemplo.app.dto.ItemCompraDTO;
import com.exemplo.app.dto.RealizarCompraDTO;
import com.exemplo.app.model.Compra;
import com.exemplo.app.model.Ingressos;
import com.exemplo.app.model.ItemCompra;
import com.exemplo.app.model.ItemCompraId;
import com.exemplo.app.model.Usuario;
import com.exemplo.app.repositories.CompraRepository;
import com.exemplo.app.repositories.IngressoRepository;
import com.exemplo.app.repositories.UsuarioRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;

@Service
@AllArgsConstructor
public class CompraService {

    private final UsuarioRepository usuarioRepository;
    private final IngressoRepository ingressoRepository;
    private final CompraRepository compraRepository;

    public void realizarCompra(Usuario usuarioLogado, RealizarCompraDTO dto){
        Compra novaCompra = new Compra();
        // Não precisa mais de novaCompra.setItens(new ArrayList<>()) se arrumou na Entidade!

        for (ItemCompraDTO itemCompraDTO : dto.itemsCompra()){
            ItemCompraId itemCompraId = new ItemCompraId();
            // LINHA REMOVIDA AQUI: itemCompraId.setIdCompra(...) - O @MapsId resolve isso!
            itemCompraId.setIdIngr(itemCompraDTO.idIngresso());

            Ingressos ingressoItemSelecionado = ingressoRepository.findById(itemCompraDTO.idIngresso())
                .orElseThrow(() -> new RuntimeException("Ingresso não encontrado"));
            
            // Bloco try-catch mantido como você fez
            try {
                ingressoItemSelecionado.realizarCompra(itemCompraDTO.quantidadeSolicitada());
                ingressoRepository.save(ingressoItemSelecionado);
            } catch (RuntimeException e){
                throw new RuntimeException("Quantidade Indisponível para ingresso: " + itemCompraDTO.idIngresso());
            }

            ItemCompra itemCompra = new ItemCompra();
            itemCompra.setId(itemCompraId);
            itemCompra.setQuantItem(itemCompraDTO.quantidadeSolicitada());
            itemCompra.setValorItem(itemCompraDTO.valorUni());
            itemCompra.setCompra(novaCompra);
            itemCompra.setIngresso(ingressoItemSelecionado);

            novaCompra.getItens().add(itemCompra);
        }

        Usuario usuarioComprador = usuarioRepository.findById(usuarioLogado.getCodigoUsuario())
            .orElseThrow(() -> new RuntimeException("Usuário não encontrado"));
        
        novaCompra.setUsuario(usuarioComprador);
        novaCompra.setDataCompra(LocalDateTime.now());
        novaCompra.setValorTotCompra(dto.totalCompra());

        compraRepository.save(novaCompra);
    }
}