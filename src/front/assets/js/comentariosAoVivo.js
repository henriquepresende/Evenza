const API_URL = 'http://localhost:8080';
const SOCKET_URL = 'http://localhost:8080/ws-chat';

// Variáveis globais
let stompClient = null;
let usuarioLogado = null;
let eventoIdAtual = 1; 

// Pega o ID da URL (ex: ?id=5)
const urlParams = new URLSearchParams(window.location.search);
if(urlParams.get('id')) {
    eventoIdAtual = urlParams.get('id');
}

let comentarioParaExcluirId = null;
let comentarioParaEditarId = null;

// =================================================================
// 1. INICIALIZAÇÃO E INTEGRAÇÃO
// =================================================================
$(document).ready(async function () {
    
    // 1. Busca quem é o usuário logado
    await carregarUsuarioLogado();

    // 2. Busca os dados do evento (Foto, Título)
    carregarDadosCabecalhoEvento();

    // 3. Monta a estrutura da página
    if ($('#main-content').length) {
        // Limpa e recria a estrutura básica
        carregarPaginaComentariosAoVivo(); 
        $('body').append(formatarModalExcluirComentario());
    }

    // 4. Se logado, carrega o chat e conecta
    if (usuarioLogado) {
        await carregarHistoricoChat();
        conectarWebSocket();
    } else {
        // Se não estiver logado, avisa ou redireciona
        // alert("Faça login para participar do chat!");
    }

    // Eventos de clique
    $('#container-comentarios').on('click', '#cancelar-resposta', function () {
        $('#label-resposta').remove();
    });
    
    $('#modalExcluirComentario').on('click', '.excluir', function () {
        excluirComentario(comentarioParaExcluirId);
    });
});

// --- FUNÇÕES DE REDE (BACKEND) ---

async function carregarUsuarioLogado() {
    const token = sessionStorage.getItem('auth-token');
    if (!token) return;

    try {
        const response = await fetch(`${API_URL}/usuarios/me`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) {
            usuarioLogado = await response.json();
        }
    } catch (error) {
        console.error("Erro ao carregar usuário:", error);
    }
}

async function carregarDadosCabecalhoEvento() {
    try {
        const response = await fetch(`${API_URL}/eventos/${eventoIdAtual}`);
        if (response.ok) {
            const evento = await response.json();
            // Atualiza visualmente os dados que o carregarDetalhesEvento criou
            $('#informacoes-evento h3').text(evento.nomeEvent);
            $('#informacoes-evento h5').text(evento.nomeLocalEvent);
            if(evento.bannerEvent) {
                let src = evento.bannerEvent.startsWith('data:') ? evento.bannerEvent : `data:image/jpeg;base64,${evento.bannerEvent}`;
                $('.container-superior > img').attr('src', src);
            }
        }
    } catch (error) {
        console.error("Erro ao carregar evento:", error);
    }
}

async function carregarHistoricoChat() {
    const token = sessionStorage.getItem('auth-token');
    try {
        // Endpoint do EventoController
        const response = await fetch(`${API_URL}/eventos/${eventoIdAtual}/chat/historico`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        
        if (response.ok) {
            const historico = await response.json();
            const divChat = $('#chat');
            divChat.empty(); // Garante que está vazio antes de encher

            historico.forEach(chatDto => {
                // Comentário Principal
                const msgData = {
                    id: chatDto.idComentario,
                    userId: chatDto.idUsuario,
                    nome: chatDto.nomeUsuario,
                    tempo: formatarData(chatDto.horario),
                    mensagem: chatDto.mensagem
                };
                const divComentario = formatarComentario(msgData);
                divChat.append(divComentario);

                // Respostas
                if(chatDto.respostas && chatDto.respostas.length > 0) {
                    let containerRespostas = $('<details>').addClass('container-respostas');
                    let summaryElement = $('<summary>').text(`Ver ${chatDto.respostas.length} respostas`);
                    containerRespostas.append(summaryElement);

                    chatDto.respostas.forEach(respDto => {
                        const divResp = formatarResposta(
                            respDto.nomeUsuario, 
                            formatarData(respDto.horario), 
                            respDto.mensagem
                        );
                        containerRespostas.append(divResp);
                    });
                    divComentario.append(containerRespostas);
                }
            });
            rolarChatParaFinal();
        }
    } catch (error) {
        console.error("Erro ao carregar histórico:", error);
    }
}

function conectarWebSocket() {
    const socket = new SockJS(SOCKET_URL);
    stompClient = Stomp.over(socket);
    stompClient.debug = null; 

    stompClient.connect({}, function (frame) {
        console.log('WebSocket Conectado!');
        stompClient.subscribe(`/topico/eventos/${eventoIdAtual}`, function (mensagem) {
            const msgRecebida = JSON.parse(mensagem.body);
            exibirMensagemRecebida(msgRecebida);
        });
    }, function (error) {
        console.error('Erro no WebSocket. Tentando reconectar...', error);
        setTimeout(conectarWebSocket, 5000);
    });
}

function enviarMensagemViaSocket(texto, idComentarioPai = null) {
    if (!stompClient || !usuarioLogado) {
        alert("Erro: Não conectado ou não logado.");
        return;
    }

    const mensagemDTO = {
        idEvento: parseInt(eventoIdAtual),
        idUsuario: usuarioLogado.codigoUsuario,
        nomeUsuario: usuarioLogado.nomeCompleto,
        mensagem: texto,
        horario: new Date().toISOString(),
        idComentarioPai: idComentarioPai ? parseInt(idComentarioPai) : null
    };

    stompClient.send(`/app/chat/${eventoIdAtual}/enviar`, {}, JSON.stringify(mensagemDTO));
}

// Função que recebe a mensagem do Socket e coloca na tela
function exibirMensagemRecebida(msg) {
    if (msg.idComentarioPai) {
        // É RESPOSTA
        const comentarioPai = $(`[data-id='${msg.idComentarioPai}']`);
        if (comentarioPai.length) {
            let containerRespostas = comentarioPai.find('.container-respostas');
            if (containerRespostas.length === 0) {
                containerRespostas = $('<details>').addClass('container-respostas');
                let summaryElement = $('<summary>').text('Ver respostas');
                containerRespostas.append(summaryElement);
                containerRespostas.attr('open', true);
                comentarioPai.append(containerRespostas);
            }
            
            const novaResposta = formatarResposta(msg.nomeUsuario, 'agora', msg.mensagem);
            containerRespostas.find('summary').after(novaResposta);
            
            const total = containerRespostas.find('.resposta-aninhada').length;
            containerRespostas.find('summary').text(`Ver ${total} respostas`);
        }
    } else {
        // É COMENTÁRIO NOVO
        const msgData = {
            id: Date.now(), // ID temporário até recarregar
            userId: msg.idUsuario,
            nome: msg.nomeUsuario,
            tempo: 'agora',
            mensagem: msg.mensagem
        };
        const div = formatarComentario(msgData);
        $('#chat').append(div);
        rolarChatParaFinal();
    }
}

// =================================================================
// 2. FUNÇÕES VISUAIS (DO SEU ARQUIVO ORIGINAL)
// =================================================================

function selecionarComentarioParaEdicao(e) {
    e.preventDefault();
    $('#label-resposta').remove();
    const inputComentario = $('#input-comentario');
    const comentarioDiv = $(this).closest('.comentario');
    const idComentario = comentarioDiv.attr('data-id');
    const textoAtual = comentarioDiv.find('> p').text(); 

    comentarioParaEditarId = idComentario;
    inputComentario.val(textoAtual);
    inputComentario.focus();
    inputComentario.attr('placeholder', 'Editando comentário... (ENTER para salvar)');
}

function excluirComentario(id) {
    if (id) {
        $(`[data-id='${id}']`).remove();
        console.log(`Comentário com ID ${id} excluído do frontend.`);
        comentarioParaExcluirId = null;
    }
}

function formatarModalExcluirComentario() {
    const modal = $('<div>').addClass('modal fade').attr({
        'id': 'modalExcluirComentario',
        'tabindex': '-1',
        'aria-labelledby': 'modalExcluirComentarioLabel',
        'aria-hidden': 'true'
    });
    const modalDialog = $('<div>').addClass('modal-dialog modal-dialog-centered');
    const modalContent = $('<div>').addClass('modal-content');
    const modalHeader = $('<div>').addClass('modal-header');
    const modalBody = $('<div>').addClass('modal-body');
    const modalFooter = $('<div>').addClass('modal-footer');
    const modalTitle = $('<h4>').addClass('modal-title').attr('id', 'modalExcluirComentarioLabel').text('Excluir Comentário?');
    const closeBtnHeader = $('<button>').addClass('btn-close').attr({
        'type': 'button',
        'data-bs-dismiss': 'modal',
        'aria-label': 'Close'
    });
    const mensagem = $('<p>').addClass('text-center').html('Voce tem certeza que quer excluir seu comentário?');
    modalBody.append(mensagem);
    const closeBtnFooter = $('<button>').addClass('btn btn-secondary mx-auto excluir').attr('data-bs-dismiss', 'modal').text('Excluir Comentário');
    modalHeader.append(modalTitle, closeBtnHeader);
    modalFooter.append(closeBtnFooter);
    modalContent.append(modalHeader, modalBody, modalFooter);
    modalDialog.append(modalContent);
    modal.append(modalDialog);
    return modal;
}

function formatarResposta(nome, tempo, mensagem) {
    let divResposta = $('<div>').addClass('comentario-geral resposta-aninhada').css('margin-left', '20px').css('border-left', '2px solid #ddd').css('padding-left', '10px').css('margin-bottom', '10px');
    let divHeader = $('<div>').addClass('header-comentario-geral');
    let h5Nome = $('<h5>').text(nome);
    let pTempo = $('<p>').text(tempo);
    divHeader.append(h5Nome, pTempo);
    let pMensagem = $('<p>').text(mensagem);
    divResposta.append(divHeader, pMensagem);
    return divResposta;
}

function selecionarComentarioResposta(e) {
    e.preventDefault();
    $('#label-resposta').remove();
    const comentarioDiv = $(this).closest('.comentario');
    const tituloComentario = comentarioDiv.find('h5').first().text();
    const textoComentario = comentarioDiv.find('> p').text();
    const comentarioPaiID = comentarioDiv.attr('data-id');

    const labelRespostaInput = $(`
            <div id="label-resposta" class="p-2 mb-2" data-pai-id="${comentarioPaiID}" style="background:#e9ecef; border-radius:5px; border-left: 4px solid #1F4061;"> 
                <small>Respondendo a <strong>${tituloComentario}</strong>:</small>
                <span style="float:right; cursor:pointer;" id="cancelar-resposta">
                    <i class="fa-solid fa-xmark"></i>
                </span>
                <br>
                <span style="font-style:italic; color:#555;">"${textoComentario.substring(0, 50)}..."</span>
            </div>
        `);
    $('.input-group.comentario').before(labelRespostaInput);
    $('#input-comentario').focus();
}

function enviarNovoComentario(e) {
    const inputEnviarComentario = $('#input-comentario');
    const comentarioNovo = inputEnviarComentario.val().trim();

    if ((e.key === "Enter" || e.type === "click") && comentarioNovo.length > 0) {
        e.preventDefault();

        if (comentarioParaEditarId !== null) {
            // A edição é local por enquanto
            const comentarioDiv = $(`[data-id='${comentarioParaEditarId}']`);
            comentarioDiv.find('> p').text(comentarioNovo);
            comentarioParaEditarId = null;
            inputEnviarComentario.attr('placeholder', 'Deixe seu comentário...');
            inputEnviarComentario.val("");
            return; 
        }

        const labelResposta = $('#label-resposta');

        if (labelResposta.length) {
            // ENVIA RESPOSTA
            const paiID = labelResposta.attr('data-pai-id');
            enviarMensagemViaSocket(comentarioNovo, paiID);
            labelResposta.remove();
        } else {
            // ENVIA COMENTÁRIO
            enviarMensagemViaSocket(comentarioNovo, null);
        }
        inputEnviarComentario.val("");
    }
}

function formatarInformacoesEvento() {
    let divInformacoes = $('<div>').attr('id', 'informacoes-evento');
    let h3Titulo = $('<h3>').text('Carregando...'); // Placeholder
    let h5Local = $('<h5>').text('...');

    let divStatus = $('<div>').attr('id', 'status');
    let divStatusIcone = $('<div>').attr('id', 'status-icone').css({
        'background-color': 'green',
        'border-radius': '50%',
        'width': '12px',
        'height': '12px'
    });
    let pStatusTempo = $('<p>').text('Ao Vivo');
    divStatus.append(divStatusIcone, pStatusTempo);
    divInformacoes.append(h3Titulo, h5Local, divStatus);
    return divInformacoes;
}

function carregarDetalhesEvento() {
    let divContainerSuperior = $('<div>').addClass('container-superior');
    // Placeholder image
    let imgEvento = $('<img>').attr('src', '../assets/img/dominguinho.jpg').attr('alt', '');
    let divInformacoes = formatarInformacoesEvento();
    divContainerSuperior.append(imgEvento, divInformacoes);
    return divContainerSuperior;
}

function formatarComentario(comentarioData) {
    // Usa usuarioLogado real
    let isUsuarioLogado = usuarioLogado && comentarioData.userId === usuarioLogado.codigoUsuario;
    let classeComentario = isUsuarioLogado ? 'comentario-usuario' : 'comentario-geral';
    let nomeAutor = isUsuarioLogado ? 'Você' : comentarioData.nome;

    let divComentario = $('<div>').addClass('comentario').addClass(classeComentario)
        .attr('data-id', comentarioData.id)
        .attr('data-user-id', comentarioData.userId);

    let divHeader = $('<div>').addClass(isUsuarioLogado ? 'header-comentario-usuario' : 'header-comentario-geral');
    let h5Nome = $('<h5>').text(nomeAutor);
    let pTempo = $('<p>').text(comentarioData.tempo);
    divHeader.append(h5Nome, pTempo);

    if (isUsuarioLogado) {
        let divDropup = $('<div>').addClass('dropup-center dropup');
        let btnOpcoes = $('<button>').addClass('btn').attr({
            'type': 'button',
            'data-bs-toggle': 'dropdown',
            'aria-expanded': 'false'
        }).html('<i class="fa-solid fa-ellipsis-vertical"></i>');

        let ulDropdown = $('<ul>').addClass('dropdown-menu');
        let liEditar = $('<li>').append($('<a>').addClass('dropdown-item').attr('href', '#').html('<i class="fa-solid fa-pen"></i>Editar Comentário'));
        liEditar.on('click', function (e) {
            selecionarComentarioParaEdicao.call(this, e);
        });

        let liExcluir = $('<li>').append($('<a>').addClass('dropdown-item').attr('href', '#').html('<i class="fa-solid fa-trash"></i>Excluir Comentário'));
        liExcluir.on('click', function (e) {
            e.preventDefault();
            const id = $(this).closest('.comentario').attr('data-id');
            comentarioParaExcluirId = id;
            $('#modalExcluirComentario').modal('show');
        });

        ulDropdown.append(liEditar, liExcluir);
        divDropup.append(btnOpcoes, ulDropdown);
        divHeader.append(divDropup);
    }

    let pMensagem = $('<p>').text(comentarioData.mensagem);
    let aResponder = $('<a>').attr('href', '#').text('Responder');
    aResponder.on('click', function (e) {
        selecionarComentarioResposta.call(this, e);
    });

    divComentario.append(divHeader, pMensagem, aResponder,);
    return divComentario;
}

function formatarInputComentario() {
    let divRow = $('<div>').addClass('row g-3 justify-content-start');
    let divInputGroup = $('<div>').addClass('input-group comentario');

    let inputComentario = $('<input>').attr({
        'type': 'text',
        'id': 'input-comentario',
        'class': 'form-control',
        'placeholder': 'Deixe seu comentário...'
    });

    inputComentario.on('keydown', function (e) {
        enviarNovoComentario(e);
    })

    let spanIcone = $('<span>').addClass('input-group-text').css('cursor', 'pointer').html('<i class="fa-solid fa-paper-plane"></i>');
    spanIcone.on('click', function (e) {
        // Simula Enter
        let event = jQuery.Event("click");
        enviarNovoComentario(event);
    })
    divInputGroup.append(inputComentario, spanIcone);
    divRow.append(divInputGroup);

    return divRow;
}

function carregarContainerComentarios() {
    let divContainerComentarios = $('<div>').attr('id', 'container-comentarios');
    let divChat = $('<div>').attr('id', 'chat');
    // Aqui removemos o mockData. O chat começa vazio e é preenchido pelo fetch
    let divInputComentario = formatarInputComentario();
    divContainerComentarios.append(divChat, divInputComentario);
    return divContainerComentarios;
}

function carregarPaginaComentariosAoVivo() {
    let main = $('#main-content').empty();
    let containerSuperior = carregarDetalhesEvento();
    main.append(containerSuperior);
    let containerComentarios = carregarContainerComentarios();
    main.append(containerComentarios);
}

function formatarData(dataISO) {
    if(!dataISO) return 'agora';
    const data = new Date(dataISO);
    const agora = new Date();
    const diffMs = agora - data;
    const diffMins = Math.floor(diffMs / 60000);

    if(diffMins < 1) return 'agora';
    if(diffMins < 60) return `há ${diffMins} min`;
    const diffHoras = Math.floor(diffMins / 60);
    if(diffHoras < 24) return `há ${diffHoras} h`;
    
    return data.toLocaleDateString('pt-BR');
}

function rolarChatParaFinal() {
    const chat = $('#chat');
    if(chat.length) {
        chat.animate({ scrollTop: chat.prop("scrollHeight") }, 500);
    }
}