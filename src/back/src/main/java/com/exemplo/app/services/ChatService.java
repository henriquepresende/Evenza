package com.exemplo.app.services;

import com.exemplo.app.dto.chatDTOs.ChatCompletoDTO;
import com.exemplo.app.dto.chatDTOs.RespostasDTO;
import com.exemplo.app.model.ChatEvento;
import com.exemplo.app.model.Evento;
import com.exemplo.app.repositories.ChatRepository;
import com.exemplo.app.repositories.EventoRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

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

    @Transactional(readOnly = true)
    public List<ChatCompletoDTO> buscarHistoricoChat(Integer idEvento) {
        ChatEvento chat = chatRepository.findByEvento_IdEvent(idEvento)
                .orElseThrow(() -> new RuntimeException("Chat não encontrado para este evento"));

        return chat.getComentariosChat().stream()
                .map(comentario -> new ChatCompletoDTO(
                        comentario.getIdComment(),
                        comentario.getUsuario().getCodigoUsuario(),
                        comentario.getUsuario().getNomeCompleto(), // Ou getNome()
                        comentario.getTextComment(),
                        comentario.getHorarioComment(),
                        comentario.getListaRespostas().stream()
                                .map(resp -> new RespostasDTO(
                                        resp.getIdResp(),
                                        resp.getUsuario().getCodigoUsuario(),
                                        resp.getUsuario().getNomeCompleto(),
                                        resp.getTextResp(),
                                        resp.getHorarioResp()
                                )).toList()
                ))
                .toList();
    }


}
