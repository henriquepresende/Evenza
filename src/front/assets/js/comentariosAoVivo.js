const API_URL = 'http://localhost:8080';
const SOCKET_URL = 'http://localhost:8080/ws-chat';

// Variáveis globais do sistema
let stompClient = null;
let usuarioLogado = null; // Será preenchido ao carregar a página
let eventoIdAtual = 1; // Padrão 1, mas tenta pegar da URL

// Tenta pegar o ID do evento da URL (ex: comentariosAoVivo.html?id=5)
const urlParams = new URLSearchParams(window.location.search);
if(urlParams.get('id')) {
    eventoIdAtual = urlParams.get('id');
}

// Variáveis visuais (mantidas do seu código original)
let comentarioParaExcluirId = null;
let comentarioParaEditarId = null;

// =================================================================
// 1. FUNÇÕES DE LÓGICA E REDE (INTEGRAÇÃO)
// =================================================================

async function carregarUsuarioLogado() {
    const token = sessionStorage.getItem('auth-token');
    if (!token) {
        // Se não tem token, não tenta buscar usuário, apenas avisa ou redireciona se necessário
        // console.warn("Usuário não logado.");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/usuarios/me`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) {
            usuarioLogado = await response.json();
            console.log("Usuário logado:", usuarioLogado.nomeCompleto);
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
            
            // Atualiza o HTML existente com dados reais
            $('#informacoes-evento h3').text(evento.nomeEvent);
            $('#informacoes-evento h5').text(evento.nomeLocalEvent);
            
            if (evento.bannerEvent) {
                let src = evento.bannerEvent.startsWith('data:') ? evento.bannerEvent : `data:image/jpeg;base64,${evento.bannerEvent}`;
                $('.container-superior img').attr('src', src);
            }
        }
    } catch (error) {
        console.error("Erro ao carregar cabeçalho do evento:", error);
    }
}

async function carregarHistoricoChat() {
    const token = sessionStorage.getItem('auth-token');
    try {
        const response = await fetch(`${API_URL}/eventos/${eventoIdAtual}/chat/historico`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        
        if (response.ok) {
            const historico = await response.json();
            const divChat = $('#chat');
            divChat.empty(); // Limpa os mocks

            historico.forEach(chatDto => {
                // 1. Renderiza comentário principal
                const msgData = {
                    id: chatDto.idComentario,
                    userId: chatDto.idUsuario,
                    nome: chatDto.nomeUsuario,
                    tempo: formatarData(chatDto.horario), // Função utilitária no final
                    mensagem: chatDto.mensagem
                };
                
                // Usa sua função original de formatação
                const divComentario = formatarComentario(msgData);
                divChat.append(divComentario);

                // 2. Renderiza respostas se houver
                if(chatDto.respostas && chatDto.respostas.length > 0) {
                    let containerRespostas = $('<details>').addClass('container-respostas');
                    let summaryElement = $('<summary>').text(`Ver ${chatDto.respostas.length} respostas`);
                    containerRespostas.append(summaryElement);

                    chatDto.respostas.forEach(respDto => {
                        // Usa sua função original de formatação de resposta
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
            
            // Rola para o final
            divChat.scrollTop(divChat.prop('scrollHeight'));
        }
    } catch (error) {
        console.error("Erro ao carregar histórico:", error);
    }
}

function conectarWebSocket() {
    const socket = new SockJS(SOCKET_URL);
    stompClient = Stomp.over(socket);
    stompClient.debug = null; // Desativa logs no console

    stompClient.connect({}, function (frame) {
        console.log('Conectado ao Chat via WebSocket!');

        stompClient.subscribe(`/topico/eventos/${eventoIdAtual}`, function (mensagem) {
            const msgRecebida = JSON.parse(mensagem.body);
            exibirMensagemRecebida(msgRecebida);
        });

    }, function (error) {
        console.error('Erro no WebSocket, tentando reconectar...', error);
        setTimeout(conectarWebSocket, 5000);
    });
}

function enviarMensagemViaSocket(texto, idComentarioPai = null) {
    if (!stompClient || !usuarioLogado) {
        alert("Você precisa estar logado para comentar.");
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

function exibirMensagemRecebida(msg) {
    // Lógica para exibir mensagem recebida em tempo real
    if (msg.idComentarioPai) {
        // É uma RESPOSTA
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
        // É um COMENTÁRIO NOVO
        const msgData = {
            id: Date.now(), // ID temporário visual
            userId: msg.idUsuario,
            nome: msg.nomeUsuario,
            tempo: 'agora',
            mensagem: msg.mensagem
        };
        const div = formatarComentario(msgData);
        $('#chat').append(div);
        $('#chat').scrollTop($('#chat').prop('scrollHeight'));
    }
}


// =================================================================
// 2. SUAS FUNÇÕES ORIGINAIS (COM PEQUENOS AJUSTES DE INTEGRAÇÃO)
// =================================================================

// Função que armazena o texto e o id do comentário selecionado para edição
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

// Função que exclui o comentário selecionado (id passado como parâmtero)
function excluirComentario(id) {
    if (id) {
        // Aqui futuramente você chamaria o backend para deletar
        $(`[data-id='${id}']`).remove();
        console.log(`Comentário com ID ${id} excluído do frontend.`);
        comentarioParaExcluirId = null;
    }
}

// Função de formatação do modal Excluir comentário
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

    const mensagem = $('<p>').addClass('text-center').html('Voce tem certeza que quer excluir seu comentário?')
    modalBody.append(mensagem);

    const closeBtnFooter = $('<button>').addClass('btn btn-secondary mx-auto excluir').attr('data-bs-dismiss', 'modal').text('Excluir Comentário');

    modalHeader.append(modalTitle, closeBtnHeader);
    modalFooter.append(closeBtnFooter);
    modalContent.append(modalHeader, modalBody, modalFooter);
    modalDialog.append(modalContent);
    modal.append(modalDialog);

    return modal;
}

// Função que cria o comentário de resposta (Visual)
function formatarResposta(nome, tempo, mensagem) {
    // Ajustei levemente o estilo aqui para garantir que fique indentado
    let divResposta = $('<div>').addClass('comentario-geral resposta-aninhada').css('margin-left', '20px').css('border-left', '2px solid #ddd').css('padding-left', '10px').css('margin-bottom', '10px');

    let divHeader = $('<div>').addClass('header-comentario-geral');
    let h5Nome = $('<h5>').text(nome).css('font-size', '0.9rem'); // Ajuste visual opcional
    let pTempo = $('<p>').text(tempo).css('font-size', '0.8rem');
    divHeader.append(h5Nome, pTempo);

    let pMensagem = $('<p>').text(mensagem);

    divResposta.append(divHeader, pMensagem);
    return divResposta;
}

// Função disparada link nos comentários, pega os dados do comentário selecionado e cria o label de resposta
function selecionarComentarioResposta(e) {
    e.preventDefault();

    $('#label-resposta').remove();

    const comentarioDiv = $(this).closest('.comentario');
    const tituloComentario = comentarioDiv.find('h5').first().text();
    const textoComentario = comentarioDiv.find('> p').text();

    const comentarioPaiID = comentarioDiv.attr('data-id');

    // Ajustei o estilo para ficar destacado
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

    // Insere ANTES do grupo de input
    $('.input-group.comentario').before(labelRespostaInput);
    $('#input-comentario').focus();
}

// Função Principal de envio (INTEGRADA)
function enviarNovoComentario(e) {
    const inputEnviarComentario = $('#input-comentario');
    const comentarioNovo = inputEnviarComentario.val().trim();

    if ((e.key === "Enter" || e.type === "click") && comentarioNovo.length > 0) {
        e.preventDefault();

        // Edição (Mantida local por enquanto, backend não implementou endpoint de editar chat ainda)
        if (comentarioParaEditarId !== null) {
            const comentarioDiv = $(`[data-id='${comentarioParaEditarId}']`);
            comentarioDiv.find('> p').text(comentarioNovo);
            comentarioParaEditarId = null;
            inputEnviarComentario.attr('placeholder', 'Deixe seu comentário...');
            inputEnviarComentario.val("");
            return; 
        }

        const labelResposta = $('#label-resposta');

        if (labelResposta.length) {
            // É UMA RESPOSTA -> Envia via Socket
            const paiID = labelResposta.attr('data-pai-id');
            enviarMensagemViaSocket(comentarioNovo, paiID);
            labelResposta.remove();
        } else {
            // É NOVO COMENTÁRIO -> Envia via Socket
            enviarMensagemViaSocket(comentarioNovo, null);
        }

        inputEnviarComentario.val("");
    }
}

// ------------------------------- Funções de formatação da página -----------------------------------------------------------

// Esta função agora é chamada com dados REAIS do backend (via carregarDadosCabecalhoEvento)
// Mas mantemos ela aqui caso o fetch falhe e precise de um fallback
function formatarInformacoesEvento() {
    let divInformacoes = $('<div>').attr('id', 'informacoes-evento');
    let h3Titulo = $('<h3>').text('Carregando evento...'); // Placeholder
    let h5Local = $('<h5>').text('...');

    let divStatus = $('<div>').attr('id', 'status');
    let divStatusIcone = $('<div>').attr('id', 'status-icone').css({
        'background-color': 'green',
        'border-radius': '50%',
        'width': '12px',
        'height': '12px'
    });
    let pStatusTempo = $('<p>').text('Ao Vivo'); // Placeholder

    divStatus.append(divStatusIcone, pStatusTempo);
    divInformacoes.append(h3Titulo, h5Local, divStatus);

    return divInformacoes;
}

function carregarDetalhesEvento() {
    let divContainerSuperior = $('<div>').addClass('container-superior');

    // Imagem placeholder
    let imgEvento = $('<img>').attr('src', '../assets/img/dominguinho.jpg').attr('alt', '');

    let divInformacoes = formatarInformacoesEvento();

    divContainerSuperior.append(imgEvento, divInformacoes);

    return divContainerSuperior;
}

// Função de criação de comentário (INTEGRADA COM DADOS REAIS)
function formatarComentario(comentarioData) {
    // Usa o usuarioLogado real vindo do backend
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

    //Chamadas de funções
    inputComentario.on('keydown', function (e) {
        enviarNovoComentario(e);
    })

    let spanIcone = $('<span>').addClass('input-group-text').css('cursor', 'pointer').html('<i class="fa-solid fa-paper-plane"></i>');
    spanIcone.on('click', function (e) {
        // Simula evento de click/enter
        let event = jQuery.Event("click");
        enviarNovoComentario(event);
    })
    divInputGroup.append(inputComentario, spanIcone);
    divRow.append(divInputGroup);

    return divRow;
}

// Função para criação do container de comentários
// (Modifiquei para criar VAZIO, pois o histórico virá do Backend)
function carregarContainerComentarios() {
    let divContainerComentarios = $('<div>').attr('id', 'container-comentarios');
    let divChat = $('<div>').attr('id', 'chat');

    // NÃO MOCKAMOS MAIS DADOS AQUI.
    // O carregamento real acontece em carregarHistoricoChat()

    let divInputComentario = formatarInputComentario();
    divContainerComentarios.append(divChat, divInputComentario);

    return divContainerComentarios;
}

// Montagem da página
function carregarPaginaComentariosAoVivo() {
    let main = $('#main-content').empty();

    let containerSuperior = carregarDetalhesEvento();
    main.append(containerSuperior);

    let containerComentarios = carregarContainerComentarios();
    main.append(containerComentarios);
}

// Utilitário para datas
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

// =================================================================
// INICIALIZAÇÃO DO DOCUMENTO
// =================================================================
$(document).ready(async function () {
    if ($('#main-content').length) {
        carregarPaginaComentariosAoVivo();
        $('body').append(formatarModalExcluirComentario())
    }

    // 1. Autenticação e Dados
    await carregarUsuarioLogado();
    
    // 2. Dados do Evento (Cabeçalho)
    carregarDadosCabecalhoEvento();

    if (usuarioLogado) {
        // 3. Histórico e WebSocket
        await carregarHistoricoChat();
        conectarWebSocket();
    }

    $('#container-comentarios').on('click', '#cancelar-resposta', function () {
        $('#label-resposta').remove();
    });
    
    $('#modalExcluirComentario').on('click', '.excluir', function () {
        excluirComentario(comentarioParaExcluirId);
    });
});