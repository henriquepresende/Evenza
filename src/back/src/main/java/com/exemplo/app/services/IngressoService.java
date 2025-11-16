package com.exemplo.app.services;

import com.exemplo.app.dto.IngressosCardDTO;
import com.exemplo.app.dto.MeusIngressosDTO;
import com.exemplo.app.model.Compra;
import com.exemplo.app.model.Ingressos;
import com.exemplo.app.model.ItemCompra;
import com.exemplo.app.model.Usuario;
import com.exemplo.app.model.enums.StatusEventoADM;
import com.exemplo.app.model.enums.StatusIngresso;
import com.exemplo.app.repositories.CompraRepository;
import com.exemplo.app.repositories.IngressoRepository;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.stereotype.Service;

import java.lang.reflect.Array;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
@AllArgsConstructor
public class IngressoService {

    private final IngressoRepository ingressoRepository;
    private final CompraRepository compraRepository;

    @Transactional
    public void verificarStatusIngresso(){
        LocalDateTime agora = LocalDateTime.now();

        List<Ingressos> paraIniciar = ingressoRepository.findAllByStatusIngressoAndInicioIngressoBefore(StatusIngresso.AGENDADO,agora);
        for (Ingressos ingresso : paraIniciar){
            ingresso.setStatusIngresso(StatusIngresso.DISPONIVEL);
            ingressoRepository.save(ingresso);
        }

        List<Ingressos> paraEncerrar = ingressoRepository.findAllByStatusIngressoAndFimIngressoBefore(StatusIngresso.DISPONIVEL,agora);
        for (Ingressos ingresso: paraEncerrar){
            ingresso.setStatusIngresso(StatusIngresso.ENCERRADO);
            ingressoRepository.save(ingresso);
        }

        List<Ingressos> paraEsgotar = ingressoRepository.findAllByStatusIngressoAndQuantDisponivel(StatusIngresso.DISPONIVEL,0);
        for (Ingressos ingresso : paraEsgotar){
            ingresso.setStatusIngresso(StatusIngresso.ESGOTADO);
            ingressoRepository.save(ingresso);
        }
    }

    @Transactional
    public MeusIngressosDTO buscarMeusIngressos(Usuario usuarioLogado){
        ArrayList<Compra> comprasUsuario = (ArrayList<Compra>) compraRepository.findAllByUsuario(usuarioLogado);
        if (comprasUsuario.isEmpty()){
            throw  new RuntimeException("Nenhuma compra encontrada para esse usuário");
        }

        ArrayList<IngressosCardDTO> ingressosUsuario = new ArrayList<>();
        for (Compra compra : comprasUsuario){
            List<ItemCompra> itens = compra.getItens();
            for (ItemCompra itemCompra : itens){
                if (itemCompra.getIngresso().getEvento().getStatusADM() == StatusEventoADM.ATIVO
                        || itemCompra.getIngresso().getEvento().getStatusADM() == StatusEventoADM.EM_ANDAMENTO){
                    IngressosCardDTO ingressosCardDTO = new IngressosCardDTO(
                            itemCompra.getIngresso().getEvento().getNomeEvent(),
                            itemCompra.getIngresso().getEvento().getBannerEvent(),
                            itemCompra.getIngresso().getNomeIngr(),
                            itemCompra.getValorItem(),
                            itemCompra.getQuantItem(),
                            itemCompra.getIngresso().getEvento().getInicioEvento(),
                            itemCompra.getIngresso().getEvento().getEndereco()
                    );
                    ingressosUsuario.add(ingressosCardDTO);
                }
            }
        }

        return new MeusIngressosDTO(ingressosUsuario);
    }


    // ----------------------------------- Metodos Utilitário ---------------------------------------------------------------
    public boolean verificarDisponibilidadeIngresso(Integer id, int quantidadeSolicitada){
        Ingressos ingressoBD = ingressoRepository.findById(id).orElseThrow(() -> new RuntimeException("Ingresso não encontrado"));

        if (ingressoBD.getStatusIngresso() != StatusIngresso.DISPONIVEL) {
            return false;
        }

        if (ingressoBD.getQuantDisponivel() == 0 || ingressoBD.getQuantDisponivel() < quantidadeSolicitada){
            ingressoBD.setStatusIngresso(StatusIngresso.ESGOTADO);
            return false;
        }

        return true;
    }


}
