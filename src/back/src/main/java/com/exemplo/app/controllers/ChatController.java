package com.exemplo.app.controllers;

import com.exemplo.app.dto.chatDTOs.MensagemChatDTO;
import com.exemplo.app.services.ChatBufferService;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;

@Controller
@RequiredArgsConstructor
public class ChatController {

    private final ChatBufferService chatBufferService;

    @MessageMapping("/chat/{idEvento}/enviar")
    @SendTo("/topico/eventos/{idEvento}")
    public MensagemChatDTO processarMensagem(@DestinationVariable Integer idEvento,@Payload MensagemChatDTO mensagemChatDTO){
        System.out.println(">>> CHEGOU NO CONTROLLER: " + mensagemChatDTO.mensagem());
        chatBufferService.adicionarAoBuffer(mensagemChatDTO);
        return mensagemChatDTO;
    }
}
