package com.exemplo.app.services;

import com.exemplo.app.dto.chatDTOs.MensagemChatDTO;
import com.exemplo.app.model.ChatEvento;
import com.exemplo.app.model.Comentario;
import com.exemplo.app.model.Resposta;
import com.exemplo.app.model.Usuario;
import com.exemplo.app.repositories.ChatRepository;
import com.exemplo.app.repositories.ComentarioRepository;
import com.exemplo.app.repositories.RespostaRepository;
import com.exemplo.app.repositories.UsuarioRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ConcurrentLinkedQueue;

@Service
@RequiredArgsConstructor
public class ChatBufferService {

    private final ComentarioRepository comentarioRepository;
    private final RespostaRepository respostaRepository;
    private final ChatRepository chatRepository;
    private final UsuarioRepository usuarioRepository;
    // Buffer memoria ram
    private final ConcurrentLinkedQueue<MensagemChatDTO> buffer = new ConcurrentLinkedQueue<>();

    public void adicionarAoBuffer(MensagemChatDTO dto){
        buffer.add(dto);
    }

    @Scheduled(fixedRate = 60000)
    @Transactional
    public void persistirBuffer(){
        if (buffer.isEmpty()) return;

        List<Comentario> comentariosParaSalvar = new ArrayList<>();
        List<Resposta> respostasParaSalvar = new ArrayList<>();

        while (!buffer.isEmpty()){
            MensagemChatDTO msg = buffer.poll();

            try {
                Usuario usuario = usuarioRepository.findById(msg.idUsuario()).orElse(null);
                if (usuario == null) continue;

                if (msg.idComentarioPai() != null){
                    Comentario comentarioPai = comentarioRepository.findById(msg.idComentarioPai()).orElse(null);

                    if (comentarioPai != null){
                        Resposta r = new Resposta();
                        r.setComentario(comentarioPai);
                        r.setUsuario(usuario);
                        r.setTextResp(msg.mensagem());
                        r.setHorarioResp(LocalDateTime.now());
                        respostasParaSalvar.add(r);
                    }
                } else {
                    ChatEvento chatEvento = chatRepository.findByEvento_IdEvent(msg.idEvento()).orElse(null);

                    if (chatEvento != null){
                        Comentario comentario = new Comentario();
                        comentario.setChat(chatEvento);
                        comentario.setUsuario(usuario);
                        comentario.setTextComment(msg.mensagem());
                        comentario.setHorarioComment(LocalDateTime.now());
                        comentariosParaSalvar.add(comentario);
                    }
                }
            } catch (Exception e){
                System.err.println("Erro ao processar mensagem do chat: " + e.getMessage());
            }

            if (!comentariosParaSalvar.isEmpty()){
                comentarioRepository.saveAll(comentariosParaSalvar);
            }

            if (!respostasParaSalvar.isEmpty()){
                respostaRepository.saveAll(respostasParaSalvar);
            }
        }
    }

}
