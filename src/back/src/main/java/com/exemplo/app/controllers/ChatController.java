package com.exemplo.app.controllers;

import com.exemplo.app.dto.chatDTOs.AlterarComentarioDTO;
import com.exemplo.app.dto.chatDTOs.MensagemChatDTO;
import com.exemplo.app.model.Usuario;
import com.exemplo.app.model.enums.TipoAcaoComentario;
import com.exemplo.app.services.ChatBufferService;
import com.exemplo.app.services.ChatService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseBody;

@Controller
@RequiredArgsConstructor
public class ChatController {

    private final ChatBufferService chatBufferService;
    private final ChatService chatService;

    @MessageMapping("/chat/{idEvento}/enviar")
    @SendTo("/topico/eventos/{idEvento}")
    public MensagemChatDTO processarMensagem(@DestinationVariable Integer idEvento,@Payload MensagemChatDTO mensagemChatDTO){
        System.out.println(">>> CHEGOU NO CONTROLLER: " + mensagemChatDTO.mensagem());
        MensagemChatDTO msgComAcao = new MensagemChatDTO(
                null,
                mensagemChatDTO.idEvento(),
                mensagemChatDTO.idUsuario(),
                mensagemChatDTO.mensagem(),
                mensagemChatDTO.idComentarioPai(),
                TipoAcaoComentario.ENVIAR
        );
        chatBufferService.adicionarAoBuffer(msgComAcao);
        return mensagemChatDTO;
    }

    @PutMapping("/api/chat/comentario/{id}")
    @ResponseBody
    public ResponseEntity<?> editarComentario(
            @PathVariable Integer id,
            @RequestBody AlterarComentarioDTO dto,
            @AuthenticationPrincipal Usuario usuarioLogado){
        try {
            chatService.atualizarComentario(id, dto.novoComentario(), usuarioLogado);
            return ResponseEntity.ok("Comentário atualizado com sucesso");
        } catch (RuntimeException e){
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @DeleteMapping("/api/chat/comentario/{id}")
    @ResponseBody
    public ResponseEntity<?> excluirComentario(
            @PathVariable Integer id,
            @AuthenticationPrincipal Usuario usuarioLogado
    ){
        try {
            chatService.excluirComentario(id,usuarioLogado);
            return ResponseEntity.ok("Comentário deletado com sucesso");
        } catch (RuntimeException e){
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}
