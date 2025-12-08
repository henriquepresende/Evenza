package com.exemplo.app.services;

import com.exemplo.app.dto.chatDTOs.ChatCompletoDTO;
import com.exemplo.app.dto.chatDTOs.MensagemChatDTO;
import com.exemplo.app.dto.chatDTOs.RespostasDTO;
import com.exemplo.app.model.ChatEvento;
import com.exemplo.app.model.Comentario;
import com.exemplo.app.model.Evento;
import com.exemplo.app.model.Resposta;
import com.exemplo.app.model.Usuario;
import com.exemplo.app.model.enums.TipoAcaoComentario;
import com.exemplo.app.repositories.ChatRepository;
import com.exemplo.app.repositories.ComentarioRepository;
import com.exemplo.app.repositories.EventoRepository;
import com.exemplo.app.repositories.RespostaRepository;
import com.exemplo.app.repositories.UsuarioRepository;
import lombok.AllArgsConstructor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@AllArgsConstructor
public class ChatService {

    private final ChatRepository chatRepository;
    private final ComentarioRepository comentarioRepository;
    private final SimpMessagingTemplate simpMessagingTemplate;
    private final UsuarioRepository usuarioRepository;
    private final RespostaRepository respostaRepository;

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


    @Transactional
    public void atualizarComentario(Integer idComentario, String novoComentario, Usuario usuarioLogado){
        Comentario comentarioAntigo = comentarioRepository.findById(idComentario)
                .orElseThrow(() -> new RuntimeException("Comentário não encontrado com id: " + idComentario));

        if (comentarioAntigo.getUsuario().getCodigoUsuario() != usuarioLogado.getCodigoUsuario()){
            throw new RuntimeException("Usuário da requisição não corresponde ao do comentário");
        }

        comentarioAntigo.setTextComment(novoComentario);
        comentarioRepository.save(comentarioAntigo);

        MensagemChatDTO notificacao = new MensagemChatDTO(
                comentarioAntigo.getIdComment(),
                comentarioAntigo.getChat().getEvento().getIdEvent(),
                comentarioAntigo.getUsuario().getCodigoUsuario(),
                comentarioAntigo.getUsuario().getNomeCompleto(),
                novoComentario,
                null,
                TipoAcaoComentario.EDITAR
        );

        simpMessagingTemplate.convertAndSend(
                "/topico/evento/" + comentarioAntigo.getChat().getEvento().getIdEvent(),
                notificacao);
    }

    public void excluirComentario(Integer idComentario, Usuario usuarioLogado){
        Comentario comentarioAntigo = comentarioRepository.findById(idComentario)
                .orElseThrow(() -> new RuntimeException("Comentário não encontrado com id: " + idComentario));

        if (comentarioAntigo.getUsuario().getCodigoUsuario() != usuarioLogado.getCodigoUsuario()){
            throw new RuntimeException("Usuário da requisição não corresponde ao do comentário");
        }

        comentarioRepository.delete(comentarioAntigo);
        MensagemChatDTO notificacao = new MensagemChatDTO(
                idComentario,
                comentarioAntigo.getChat().getEvento().getIdEvent(),
                null,
                null,
                null,
                null,
                TipoAcaoComentario.EXCLUIR
        );

        simpMessagingTemplate.convertAndSend("/topico/eventos/" + comentarioAntigo.getChat().getEvento().getIdEvent(), notificacao);
    }

    @Transactional
    public MensagemChatDTO salvarComentarioDireto(MensagemChatDTO msgDTO) {
        Usuario usuario = usuarioRepository.findById(msgDTO.idUsuario())
                .orElseThrow(() -> new RuntimeException("Usuário não encontrado"));

        Integer novoId = null;

        if (msgDTO.idComentarioPai() != null) {
            // É UMA RESPOSTA
            Comentario pai = comentarioRepository.findById(msgDTO.idComentarioPai())
                    .orElseThrow(() -> new RuntimeException("Comentário pai não encontrado no banco"));

            Resposta r = new Resposta();
            r.setComentario(pai);
            r.setUsuario(usuario);
            r.setTextResp(msgDTO.mensagem());
            r.setHorarioResp(LocalDateTime.now());

            r = respostaRepository.save(r); // O banco gera o ID aqui
            novoId = r.getIdResp();

        } else {
            // É UM COMENTÁRIO RAIZ
            ChatEvento chat = chatRepository.findByEvento_IdEvent(msgDTO.idEvento())
                    .orElseThrow(() -> new RuntimeException("Chat não encontrado"));

            Comentario c = new Comentario();
            c.setChat(chat);
            c.setUsuario(usuario);
            c.setTextComment(msgDTO.mensagem());
            c.setHorarioComment(LocalDateTime.now());

            c = comentarioRepository.save(c); // O banco gera o ID aqui
            novoId = c.getIdComment();
        }

        // Retorna o DTO com o ID REAL que acabou de ser gerado
        return new MensagemChatDTO(
                novoId, // <--- ID REAL DO BANCO
                msgDTO.idEvento(),
                msgDTO.idUsuario(),
                usuario.getNomeCompleto(),
                msgDTO.mensagem(),
                msgDTO.idComentarioPai(),
                TipoAcaoComentario.ENVIAR
        );
    }

}
