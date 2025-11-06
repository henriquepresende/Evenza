package com.exemplo.app.services;

import com.exemplo.app.model.Ingressos;
import com.exemplo.app.model.enums.StatusIngresso;
import com.exemplo.app.repositories.IngressoRepository;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@AllArgsConstructor
public class IngressoService {

    private final IngressoRepository ingressoRepository;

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
    public void alterarStatusIngresso(Integer id){
        Ingressos ingressoBD = ingressoRepository.findById(id).orElseThrow(() -> new RuntimeException("Ingresso não encontrado"));

        if (ingressoBD.getStatusIngresso() != StatusIngresso.DISPONIVEL) {
            return;
        }

        if (ingressoBD.getQuantDisponivel() == 0){
            ingressoBD.setStatusIngresso(StatusIngresso.ESGOTADO);
        } else if (ingressoBD.getFimIngresso().isBefore(LocalDateTime.now())){
            ingressoBD.setStatusIngresso(StatusIngresso.ENCERRADO);
        }

    }


}
