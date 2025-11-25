package com.exemplo.app.controllers;

import com.exemplo.app.dto.compraEingressoDTOS.IngressoSelecionadoDTO;
import com.exemplo.app.dto.compraEingressoDTOS.MeusIngressosDTO;
import com.exemplo.app.model.Usuario;
import com.exemplo.app.services.IngressoService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/ingressos")
@RequiredArgsConstructor
public class IngressoController {

    private final IngressoService ingressoService;

    @PostMapping("/disponibilidade")
    public ResponseEntity<?> verificarDisponibilidadeIngresso(@Valid @RequestBody IngressoSelecionadoDTO dto){
        if (ingressoService.verificarDisponibilidadeIngresso(dto.idIngresso(),dto.quantidadeSolicitada())){
            return new ResponseEntity<>("Ingresso disponível", HttpStatus.OK);
        } else {
            return new ResponseEntity<>("Ingresso indisponível", HttpStatus.BAD_REQUEST);
        }
    }

    @GetMapping("/meus-ingressos")
    public ResponseEntity<?> buscarMeusIngressos (@AuthenticationPrincipal Usuario usuarioLogado){
        try {
            MeusIngressosDTO dto = ingressoService.buscarMeusIngressos(usuarioLogado);
            return ResponseEntity.ok(dto);
        } catch (RuntimeException e){
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

}
