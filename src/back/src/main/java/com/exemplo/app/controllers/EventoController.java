package com.exemplo.app.controllers;

import com.exemplo.app.dto.EventoRegisterDTO;
import com.exemplo.app.dto.ResponseDTO;
import com.exemplo.app.model.Endereco;
import com.exemplo.app.model.Evento;
import com.exemplo.app.services.EventoService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/eventos")
@RequiredArgsConstructor
public class EventoController {

    private final EventoService eventoService;

    @PostMapping("/criar")
    public ResponseEntity<?> cadastrarEvento(@Valid @RequestBody EventoRegisterDTO dto){
        try {
            Evento novoEvento = eventoService.criarEvento(dto);
            return new ResponseEntity<>(novoEvento, HttpStatus.OK);
        } catch (RuntimeException e){
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}
