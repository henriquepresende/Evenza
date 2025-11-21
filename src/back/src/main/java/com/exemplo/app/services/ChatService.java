package com.exemplo.app.services;

import com.exemplo.app.model.ChatEvento;
import com.exemplo.app.model.Evento;
import com.exemplo.app.repositories.ChatRepository;
import com.exemplo.app.repositories.EventoRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@AllArgsConstructor
public class ChatService {

    private EventoRepository eventoRepository;
    private ChatRepository chatRepository;

    public void abrirChat(List<Evento> eventosAoVivo){
        for (Evento evento : eventosAoVivo){
            ChatEvento chat = chatRepository.findByEvento_IdEvent(evento.getIdEvent()).orElse(new ChatEvento());
            chat.setEvento(evento);
            evento.setChatEvento(chat);
            chatRepository.save(chat);
        }
    }


}
