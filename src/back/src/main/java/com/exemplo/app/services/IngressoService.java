package com.exemplo.app.services;

import com.exemplo.app.model.Ingressos;
import com.exemplo.app.model.enums.StatusIngresso;
import com.exemplo.app.repositories.IngressoRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Optional;

@Service
@AllArgsConstructor
public class IngressoService {

    private final IngressoRepository ingressoRepository;

    public void alterarStatusIngresso(Integer id){
        Ingressos ingressoBD = ingressoRepository.findById(id).orElseThrow(() -> new RuntimeException("Ingresso não encontrado"));

        if (ingressoBD.getQuantDisponivel() == 0){
            ingressoBD.setStatusIngresso(StatusIngresso.ESGOTADO);
        }

        if (ingressoBD.getFimIngresso().isAfter(LocalDateTime.now())){
            ingressoBD.setStatusIngresso(StatusIngresso.ENCERRADO);
        }
    }


}
