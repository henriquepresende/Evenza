package com.exemplo.app.services;

import com.exemplo.app.dto.eventoDTOs.EventoCardDTO;
import com.exemplo.app.dto.eventoDTOs.EventoMapaDTO;
import com.exemplo.app.dto.eventoDTOs.EventoRegisterDTO;
import com.exemplo.app.dto.eventoDTOs.EventoResponseDTO;
import com.exemplo.app.dto.eventoDTOs.EventoSumarioDTO;
import com.exemplo.app.dto.compraEingressoDTOS.IngressoDTO;
import com.exemplo.app.dto.compraEingressoDTOS.IngressoSumarioDTO;
import com.exemplo.app.dto.eventoDTOs.MeusEventosCardDTO;
import com.exemplo.app.dto.eventoDTOs.VendaCronologicaDTO;
import com.exemplo.app.dto.eventoDTOs.VisualizacaoDiariaEventoDTO;
import com.exemplo.app.model.Evento;
import com.exemplo.app.model.Ingressos;
import com.exemplo.app.model.Usuario;
import com.exemplo.app.model.VisualizacaoDiariaEvento;
import com.exemplo.app.model.enums.StatusEventoADM;
import com.exemplo.app.model.enums.StatusIngresso;
import com.exemplo.app.repositories.EventoRepository;
import com.exemplo.app.repositories.IngressoRepository;
import com.exemplo.app.repositories.VisualizacaoDiariaRepository;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
@AllArgsConstructor
public class EventoService {

    private final EventoRepository eventoRepository;
    private final VisualizacaoDiariaRepository visualizacaoDiariaRepository;
    private final IngressoRepository ingressoRepository;
    private final ChatService chatService;

    // -------------------------------------------- REQUISIÇÃO POST ------------------------------------------------------------
    @Transactional
    public Evento criarEvento(EventoRegisterDTO dto, Usuario usuarioLogado){
        Optional<Evento> eventoExistente = this.eventoRepository
                .findByNomeEventAndInicioEventoAndNomeLocalEvent(dto.nomeEvent(), dto.inicioEvento(), dto.nomeLocalEvent());

        if (eventoExistente.isPresent()){
            throw new RuntimeException("Um evento com este nome, data e local já existe.");
        }

        Evento novoEvento = new Evento();
        settarDadosEvento(novoEvento,dto,usuarioLogado);

        novoEvento.setListaIngressos(new ArrayList<>());

        // 3. Mapear os DTOs de Ingresso para Entidades de Ingresso
        if (dto.ingressos() != null && !dto.ingressos().isEmpty()) {
            for (IngressoDTO ingressoDTO : dto.ingressos()) {
                Ingressos novoIngresso = new Ingressos();
                mapearDtoParaEntidade(ingressoDTO,novoIngresso);

                novoIngresso.setStatusIngresso(StatusIngresso.AGENDADO);
                novoIngresso.setEvento(novoEvento);
                novoEvento.getListaIngressos().add(novoIngresso);
            }
        }

            return eventoRepository.save(novoEvento);

    }

    // ----------------------------------------------- REQUISIÇÃO PUT(UPDATE) -----------------------------------------
    @Transactional
    public Evento atualizarEvento (Integer idEvento, EventoRegisterDTO dto, Usuario usuarioLogado){
        Evento eventoBD = eventoRepository.findById(idEvento).orElseThrow(() -> new RuntimeException("Evento não encontrado com id: " + idEvento));

        if (!eventoBD.getUsuario().getCodigoUsuario().equals(usuarioLogado.getCodigoUsuario())){
            throw new RuntimeException("Acesso negado: Somente o dono do evento pode editar suas informações");
        }

        settarDadosEvento(eventoBD,dto,usuarioLogado);

        Map<Integer, Ingressos> ingressosExistentesMap = eventoBD.getListaIngressos().stream()
                .collect(Collectors.toMap(Ingressos::getIdIngr, Function.identity()));

        // Cria a nova lista de ingressos que o evento terá
        List<Ingressos> novaListaIngressos = new ArrayList<>();

        for (IngressoDTO ingDTO : dto.ingressos()) {
            if (ingDTO.idIngr() == null) {
                // Cenário 1: NOVO INGRESSO (ID é null)
                Ingressos novoIngresso = new Ingressos();
                mapearDtoParaEntidade(ingDTO, novoIngresso);
                novoIngresso.setStatusIngresso(StatusIngresso.AGENDADO);
                novoIngresso.setEvento(eventoBD);
                novaListaIngressos.add(novoIngresso);
            } else {
                // Cenário 2: INGRESSO EXISTENTE (ID preenchido)
                Ingressos ingressoParaAtualizar = ingressosExistentesMap.get(ingDTO.idIngr());
                if (ingressoParaAtualizar != null) {
                    mapearDtoParaEntidade(ingDTO, ingressoParaAtualizar);
                    novaListaIngressos.add(ingressoParaAtualizar);
                }
            }
        }

        eventoBD.getListaIngressos().clear();
        eventoBD.getListaIngressos().addAll(novaListaIngressos);

        return eventoRepository.save(eventoBD);
    }

    //---------------------------------------- METODOS DE REQUISIÇÃO GET ----------------------------------------------
    public EventoResponseDTO buscarEventoPorId(Integer id){
        Evento eventoBD = eventoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Evento não encontrado com id: " + id));

        EventoResponseDTO detalhesEvento = new EventoResponseDTO(
                eventoBD.getIdEvent(),
                eventoBD.getNomeEvent(),
                eventoBD.getBannerEvent(),
                eventoBD.getDescricaoEvent(),
                eventoBD.getInicioEvento(),
                eventoBD.getFimEvento(),
                eventoBD.getNomeLocalEvent(),
                eventoBD.getListaIngressos().stream()
                        .map(ingresso -> new IngressoDTO(
                                ingresso.getIdIngr(),
                                ingresso.getNomeIngr(),
                                ingresso.getQuantDisponivel(),
                                ingresso.getValorIngr(),
                                ingresso.getInicioIngresso(),
                                ingresso.getFimIngresso(),
                                ingresso.getStatusIngresso()
                        ))
                        .collect(Collectors.toList())
        );
        registrarVisualizacao(eventoBD);
        return detalhesEvento;
    }

    public List<EventoCardDTO> listarTodosEventos(){
        List<StatusEventoADM> statusVisiveis = Arrays.asList(
                StatusEventoADM.ATIVO,
                StatusEventoADM.EM_ANDAMENTO
        );

        List<Evento> eventos = eventoRepository.findAllByStatusADMIn(statusVisiveis);

        return settarEventoCardDTO(eventos);
    }

     public List<MeusEventosCardDTO> listarMeusEventos(Usuario usuarioLogado){
        List<Evento> eventos = eventoRepository.findAllByUsuario(usuarioLogado);

        return eventos.stream()
                .map(evento -> new MeusEventosCardDTO(
                        evento.getIdEvent(),
                        evento.getNomeEvent(),
                        evento.getInicioEvento(),
                        evento.getBannerEvent(),
                        evento.getStatusADM()
                ))
                .collect(Collectors.toList());
     }
//----------------------- Get para sumario executivo e seus gráficos -----------------------------------------------------
     public EventoSumarioDTO buscarMeuEventoPorId(Integer idEvento, Usuario usuarioLogado){
        Evento eventoBD = eventoRepository.findById(idEvento)
                .orElseThrow(() -> new RuntimeException("Evento não encontrado com id: " + idEvento));
        if (!eventoBD.getUsuario().getCodigoUsuario().equals(usuarioLogado.getCodigoUsuario())) {
            throw new RuntimeException("Acesso negado: Este evento não pertence a você.");
        }

        List<IngressoSumarioDTO> ingressosSumario = eventoBD.getListaIngressos().stream()
                .map(ing -> new IngressoSumarioDTO(
                    ing.getIdIngr(),
                    ing.getNomeIngr(),
                    ing.getQuantDisponivel(),
                    ing.getQuantVendida(),
                    ing.getValorIngr(),
                    ing.getInicioIngresso(),
                    ing.getFimIngresso(),
                    ing.getStatusIngresso()
                ))
                .collect(Collectors.toList());

        return new EventoSumarioDTO(
                eventoBD.getIdEvent(),
                eventoBD.getNomeEvent(),
                eventoBD.getBannerEvent(),
                eventoBD.getDescricaoEvent(),
                eventoBD.getInicioEvento(),
                eventoBD.getFimEvento(),
                eventoBD.getNomeLocalEvent(),
                eventoBD.getEndereco(),
                eventoBD.getGeneroEvent(),
                eventoBD.getStatusADM(),
                ingressosSumario
        );
    }

    @Transactional
    public List<VisualizacaoDiariaEventoDTO> buscarVisualizacoesDiariasEvento(Integer id, Usuario usuarioLogado){
        Evento eventoBD = eventoRepository.findById(id).orElseThrow(()-> new RuntimeException("Evento não encontrado com id" + id));
        List<VisualizacaoDiariaEventoDTO> listaVisualizacoes =  new ArrayList<>();
        for (VisualizacaoDiariaEvento visualizacaoDiariaEvento : eventoBD.getVisualizacoesDiarias()){
            VisualizacaoDiariaEventoDTO dto = new VisualizacaoDiariaEventoDTO(
                    visualizacaoDiariaEvento.getData(),
                    visualizacaoDiariaEvento.getContagem());

            listaVisualizacoes.add(dto);
        }

        return listaVisualizacoes;
    }

    @Transactional
    public List<VendaCronologicaDTO> buscarVendasCronologicasPorEvento(Integer idEvento, Usuario usuarioLogado) {

        Evento eventoBD = eventoRepository.findById(idEvento)
                .orElseThrow(() -> new RuntimeException("Evento não encontrado com id: " + idEvento));

        if (!eventoBD.getUsuario().getCodigoUsuario().equals(usuarioLogado.getCodigoUsuario())) {
            throw new RuntimeException("Acesso negado: Este evento não pertence a você.");
        }

        return ingressoRepository.findVendasCronologicasPorEvento(idEvento);
    }
//------------------------------------------------------------------------------------------------------
    @Transactional
    public List<EventoMapaDTO> buscarEventosMapa(){
        List<StatusEventoADM> statusVisiveis = Arrays.asList(
                StatusEventoADM.ATIVO,
                StatusEventoADM.EM_ANDAMENTO
        );

        List<Evento> eventos = eventoRepository.findAllByStatusADMIn(statusVisiveis);

        return eventos.stream()
                .map(evento -> new EventoMapaDTO(
                        evento.getIdEvent(),
                        evento.getNomeEvent(),
                        evento.getBannerEvent(),
                        evento.getEndereco().getLatitude(),
                        evento.getEndereco().getLongitude()
                )).collect(Collectors.toList());

    }

    @Transactional
    public List<EventoCardDTO> buscarListaIngressosAoVivo(){
        List<Evento> eventosAoVivo = eventoRepository.findAllByStatusADM(StatusEventoADM.EM_ANDAMENTO);

        if (eventosAoVivo.isEmpty())
            throw new RuntimeException("Nenhum evento ao vivo encontrado");

        return settarEventoCardDTO(eventosAoVivo);
    }

    @Transactional
    public List<EventoCardDTO> buscarEventosHoje(){
        LocalDate hoje = LocalDate.now();
        LocalDateTime inicioDia = hoje.atStartOfDay();
        LocalDateTime fimDia = hoje.atTime(java.time.LocalTime.MAX);

        List<Evento> eventosHoje = eventoRepository.findAllByInicioEventoBetween(inicioDia, fimDia);

        if (eventosHoje.isEmpty()) {
            throw new RuntimeException("Nenhum evento se inicia hoje");
        }
        return settarEventoCardDTO(eventosHoje);
    }
    //------------------------------------------- REQUISIÇÃO DELETE --------------------------------------------
    @Transactional
    public void deletarEvento(Integer idEvento, Usuario usuarioLogado) {
        Evento eventoBD = eventoRepository.findById(idEvento)
                .orElseThrow(() -> new RuntimeException("Evento não encontrado com id: " + idEvento));
        if (!eventoBD.getUsuario().getCodigoUsuario().equals(usuarioLogado.getCodigoUsuario())) {
            throw new RuntimeException("Acesso negado: Somente o dono do evento pode excluí-lo.");
        }
        eventoRepository.delete(eventoBD);
    }


    // ----------------------------------------- MÉTODOS TEMPORIZADOS ------------------------------------------------
    @Transactional
    public void verificarStatusEvento(){
        LocalDateTime agora = LocalDateTime.now();

        List<Evento> paraIniciar = eventoRepository.findAllByStatusADMAndInicioEventoBefore(StatusEventoADM.ATIVO,agora);
        chatService.abrirChat(paraIniciar);
        for (Evento evento : paraIniciar){
            evento.setStatusADM(StatusEventoADM.EM_ANDAMENTO);
            eventoRepository.save(evento);
        }

        List<Evento> paraEncerra = eventoRepository.findAllByStatusADMAndFimEventoBefore(StatusEventoADM.EM_ANDAMENTO,agora);
        for (Evento evento : paraEncerra){
            evento.setStatusADM(StatusEventoADM.ENCERRADO);
            eventoRepository.save(evento);
        }
    }

    // --------------------------------- Métodos utilitários ---------------------------------------------------------
    private void mapearDtoParaEntidade(IngressoDTO dto, Ingressos entidade) {
        entidade.setNomeIngr(dto.nomeIngr());
        entidade.setQuantDisponivel(dto.quantDisponivel());
        entidade.setValorIngr(dto.valorIngr());
        entidade.setInicioIngresso(dto.inicioIngresso());
        entidade.setFimIngresso(dto.fimIngresso());
    }
    private void settarDadosEvento(Evento evento, EventoRegisterDTO dto, Usuario usuarioLogado){
        evento.setNomeEvent(dto.nomeEvent());
        evento.setBannerEvent(dto.bannerEvent());
        evento.setNomeLocalEvent(dto.nomeLocalEvent());
        evento.setEndereco(dto.endereco());
        evento.setGeneroEvent(dto.generoEvento());
        evento.setDescricaoEvent(dto.descricaoEvent());
        evento.setInicioEvento(dto.inicioEvento());
        evento.setFimEvento(dto.fimEvento());
        evento.setStatusADM(StatusEventoADM.ATIVO);
        evento.setUsuario(usuarioLogado);
    }

    private List<EventoCardDTO> settarEventoCardDTO(List<Evento> eventos){
        return eventos.stream()
                .map(evento -> {

                    BigDecimal minPrice = evento.getListaIngressos().stream()
                            .map(Ingressos::getValorIngr)
                            .min(Comparator.naturalOrder())
                            .orElse(BigDecimal.ZERO);

                    String preco = (minPrice.compareTo(BigDecimal.ZERO) > 0) ? "pago" : "gratis";

                    String categoria = evento.getGeneroEvent().name().toLowerCase();

                    return new EventoCardDTO(
                            evento.getIdEvent(),
                            evento.getNomeEvent(),
                            evento.getInicioEvento(),
                            evento.getNomeLocalEvent(),
                            evento.getBannerEvent(),
                            evento.getEndereco().getCidade(),
                            evento.getEndereco().getUf(),
                            categoria,
                            preco,
                            evento.getStatusADM()
                    );
                })
                .collect(Collectors.toList());
    }

    private void registrarVisualizacao(Evento evento) {
        LocalDate hoje = LocalDate.now();

        // 1. Tenta encontrar a contagem de HOJE para este evento
        Optional<VisualizacaoDiariaEvento> contagemHoje = visualizacaoDiariaRepository.findByEventoAndData(evento, hoje);

        if (contagemHoje.isPresent()) {
            // 2. Se já existe, apenas incrementa
            VisualizacaoDiariaEvento contagem = contagemHoje.get();
            contagem.incrementarContagem();
            visualizacaoDiariaRepository.save(contagem);
        } else {
            // 3. Se não existe (primeira view do dia), cria um novo registro
            VisualizacaoDiariaEvento novaContagem = new VisualizacaoDiariaEvento(evento, hoje, 1);
            visualizacaoDiariaRepository.save(novaContagem);
        }

        evento.adicionarVisualizacao();
        eventoRepository.save(evento);
    }
}
