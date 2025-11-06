package com.exemplo.app.services;

import lombok.AllArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
public class TemporizadorTarefasService {

    private final IngressoService ingressoService;
    private final EventoService eventoService;

    @Scheduled(fixedRate = 60000)
    public void executarTarefasAgendadas(){

        ingressoService.verificarStatusIngresso();

        eventoService.verificarStatusEvento();
    }
}
