package com.exemplo.app.controllers;

import com.exemplo.app.dto.chatDTOs.ChatCompletoDTO;
import com.exemplo.app.dto.eventoDTOs.EventoCardDTO;
import com.exemplo.app.dto.eventoDTOs.EventoMapaDTO;
import com.exemplo.app.dto.eventoDTOs.EventoRegisterDTO;
import com.exemplo.app.dto.eventoDTOs.EventoResponseDTO;
import com.exemplo.app.dto.eventoDTOs.EventoSumarioDTO;
import com.exemplo.app.dto.eventoDTOs.MeusEventosCardDTO;
import com.exemplo.app.dto.eventoDTOs.VendaCronologicaDTO;
import com.exemplo.app.dto.eventoDTOs.VisualizacaoDiariaEventoDTO;
import com.exemplo.app.model.Evento;
import com.exemplo.app.model.Usuario;
import com.exemplo.app.services.ChatService;
import com.exemplo.app.services.EventoService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/eventos")
@RequiredArgsConstructor
public class EventoController {

    private final EventoService eventoService;
    private final ChatService chatService;

    @PostMapping("/criar")
    public ResponseEntity<?> cadastrarEvento(@Valid @RequestBody EventoRegisterDTO dto, @AuthenticationPrincipal Usuario usuarioLogado){
        try {
            Evento novoEvento = eventoService.criarEvento(dto, usuarioLogado);
            return ResponseEntity
                    .status(HttpStatus.CREATED) 
                    .body(Map.of("idEvent", novoEvento.getIdEvent(), "message", "Evento criado com sucesso"));
        } catch (RuntimeException e){
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/meus-eventos/{id}/editar")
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


    @GetMapping("/all")
    public ResponseEntity<List<EventoCardDTO>> buscarTodosOsEventos(){
        List<EventoCardDTO> eventos = eventoService.listarTodosEventos();
        return ResponseEntity.ok(eventos);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> buscarEventoPorId(@PathVariable Integer id){
        try {
            EventoResponseDTO eventoResponseDTO = eventoService.buscarEventoPorId(id);
            return ResponseEntity.ok(eventoResponseDTO);
        } catch (RuntimeException e){
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/meus-eventos")
    public ResponseEntity<List<MeusEventosCardDTO>> buscarMeusEventos(
            @AuthenticationPrincipal Usuario usuarioLogado
    ) {
        List<MeusEventosCardDTO> eventos = eventoService.listarMeusEventos(usuarioLogado);
        return ResponseEntity.ok(eventos);
    }

    //----------------------- Get para sumario executivo e seus gráficos -----------------------------------------------------
    @GetMapping("/meus-eventos/{id}")
    public ResponseEntity<?> buscarMeuEventoPorId(
            @PathVariable Integer id,
            @AuthenticationPrincipal Usuario usuarioLogado
    ) {
        try {
            EventoSumarioDTO dto = eventoService.buscarMeuEventoPorId(id, usuarioLogado);
            return ResponseEntity.ok(dto);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/meus-eventos/{id}/estatisticas/visualizacoes")
    public ResponseEntity<?> buscarEstatisticasVisualizacoes(
            @PathVariable Integer id,
            @AuthenticationPrincipal Usuario usuarioLogado){
        try {
            List<VisualizacaoDiariaEventoDTO> listaVisualizacoes = eventoService.buscarVisualizacoesDiariasEvento(id,usuarioLogado);
            return ResponseEntity.ok(listaVisualizacoes);
        } catch (RuntimeException e){
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/meus-eventos/{id}/estatisticas/vendas")
    public ResponseEntity<?> buscarEstatisticasVendas(@PathVariable Integer id, @AuthenticationPrincipal Usuario usuarioLogado){
        try {
            List<VendaCronologicaDTO> vendas = eventoService.buscarVendasCronologicasPorEvento(id,usuarioLogado);
            return ResponseEntity.ok(vendas);
        } catch (RuntimeException e){
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/mapa")
    public ResponseEntity<List<EventoMapaDTO>> buscarEventosMapa(){
        List<EventoMapaDTO> eventoMapaDTOList = eventoService.buscarEventosMapa();
        return ResponseEntity.ok(eventoMapaDTOList);
    }

    @GetMapping("/ao-vivo")
    public ResponseEntity<?> buscarEventosAoVivo(){
        try{
            List<EventoCardDTO> eventosAoVivo = eventoService.buscarListaIngressosAoVivo();
            return ResponseEntity.ok(eventosAoVivo);
        } catch (RuntimeException e){
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/hoje")
    public ResponseEntity<?> buscarEventoHoje(){
        try {
            List<EventoCardDTO> eventosHoje = eventoService.buscarEventosHoje();
            return ResponseEntity.ok(eventosHoje);
        } catch (RuntimeException e){
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/{id}/chat/historico")
    public ResponseEntity<?> buscarHistoricoChat(@PathVariable Integer id){
        try {
            List<ChatCompletoDTO> chatCompletoDTOS = chatService.buscarHistoricoChat(id);
            return ResponseEntity.ok(chatCompletoDTOS);
        } catch (RuntimeException e){
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @DeleteMapping("/meus-eventos/{id}")
    public ResponseEntity<?> deletarEvento(
            @PathVariable Integer id,
            @AuthenticationPrincipal Usuario usuarioLogado
    ) {
        try {
            eventoService.deletarEvento(id, usuarioLogado);
            // Retorna 204 No Content, padrão para DELETE bem-sucedido
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}

