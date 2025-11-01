package com.exemplo.app.controllers;

import com.exemplo.app.dto.EventoCardDTO;
import com.exemplo.app.dto.EventoRegisterDTO;
import com.exemplo.app.dto.EventoResponseDTO;
import com.exemplo.app.dto.ResponseDTO;
import com.exemplo.app.model.Endereco;
import com.exemplo.app.model.Evento;
import com.exemplo.app.model.Usuario;
import com.exemplo.app.services.EventoService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/eventos")
@RequiredArgsConstructor
public class EventoController {

    private final EventoService eventoService;

    @PostMapping("/criar")
    public ResponseEntity<?> cadastrarEvento(@Valid @RequestBody EventoRegisterDTO dto, @AuthenticationPrincipal Usuario usuarioLogado){
        try {
            Evento novoEvento = eventoService.criarEvento(dto, usuarioLogado);
            return new ResponseEntity<>(novoEvento, HttpStatus.OK);
        } catch (RuntimeException e){
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("meus-eventos/{id}/editar")
    public ResponseEntity<?> atualizarEvento(
            @PathVariable Integer id,
            @Valid @RequestBody EventoRegisterDTO dto,
            @AuthenticationPrincipal Usuario usuarioLogado){
        try {
            Evento eventoAtualizado = eventoService.atualizarEvento(id,dto,usuarioLogado);
            return ResponseEntity.ok(eventoAtualizado);
        } catch (RuntimeException e){
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }


    @GetMapping("all")
    public ResponseEntity<List<EventoCardDTO>> buscarTodosOsEventos(){
        List<EventoCardDTO> eventos = eventoService.listarTodosEventos();
        return ResponseEntity.ok(eventos);
    }

    @GetMapping("{id}")
    public ResponseEntity<?> buscarEventoPorId(@PathVariable Integer id){
        try {
            EventoResponseDTO eventoResponseDTO = eventoService.buscarEventoPorId(id);
            return ResponseEntity.ok(eventoResponseDTO);
        } catch (RuntimeException e){
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("meus-eventos")

    @GetMapping("meus-eventos/{id}")
}
