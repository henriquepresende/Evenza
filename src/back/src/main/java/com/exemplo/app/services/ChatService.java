package com.exemplo.app.services;

import com.exemplo.app.model.ChatEvento;
import com.exemplo.app.model.Evento;
import com.exemplo.app.repositories.ChatRepository;
import com.exemplo.app.repositories.EventoRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@AllArgsConstructor
public class ChatService {

    private EventoRepository eventoRepository;
    private ChatRepository chatRepository;

    public void abrirChat(List<Evento> eventosAoVivo){
        for (Evento evento : eventosAoVivo){
            ChatEvento novoChat = new ChatEvento();
            novoChat.setEvento(evento);
            evento.setChatEvento(novoChat);

            chatRepository.save(novoChat);
            eventoRepository.save(evento);
        }
    }


}
