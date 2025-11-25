const API_URL = 'http://localhost:8080';
const SOCKET_URL = 'http://localhost:8080/ws-chat';

// Variáveis globais
let stompClient = null;
let usuarioLogado = null;
let eventoIdAtual = 1;

// Pega o ID da URL (ex: ?id=5)
const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get('id')) {
    eventoIdAtual = urlParams.get('id');
}

let comentarioParaExcluirId = null;
let comentarioParaEditarId = null;

// =================================================================
// 1. INICIALIZAÇÃO
// =================================================================
$(document).ready(async function () {

    // 1. Verifica Login (Atualiza Header e define usuarioLogado)
    await verificarEstadoLogin();

    // 2. Busca dados do evento
    carregarDadosCabecalhoEvento();

    // 3. Se necessário, monta estrutura básica
    if ($('#main-content').length) {
        // Se já tem o HTML estático, ok. Senão, recria.
        if ($('#chat').length === 0) {
            carregarPaginaComentariosAoVivo();
        }
        $('body').append(formatarModalExcluirComentario());
    }

    // 4. Lógica de Exibição do Chat
    if (usuarioLogado) {
        // LOGADO: Pode escrever
        $('#area-input-comentario').show();
        $('#aviso-login').hide();
    } else {
        // DESLOGADO: Somente leitura
        $('#area-input-comentario').hide(); // Esconde o input
        $('#aviso-login').show(); // Mostra "Faça login para comentar"
    }

    // 5. Carrega o chat (funciona para todos)
    // Carrega histórico
    await carregarHistoricoChat();
    // Conecta no WebSocket (para ler em tempo real)
    conectarWebSocket();


    // Eventos de clique
    $('#container-comentarios').on('click', '#cancelar-resposta', function () {
        $('#label-resposta').remove();
    });

    $('#modalExcluirComentario').on('click', '.excluir', function () {
        excluirComentario(comentarioParaExcluirId);
    });

    // Logout
    const logoutButton = document.getElementById('logout-button');
    if (logoutButton) {
        logoutButton.addEventListener('click', (event) => {
            event.preventDefault();
            sessionStorage.clear();
            window.location.href = '../index.html'; // Volta pra home
        });
    }

    $(document).on('keydown', '#input-comentario', function (e) {
        if (e.key === "Enter") {
            enviarNovoComentario(e);
        }
    });

    $(document).on('click', '.input-group-text', function (e) {
        e.preventDefault();
        let event = jQuery.Event("click");
        enviarNovoComentario(event);
    });
});

// =================================================================
// 2. FUNÇÕES DE USUÁRIO E HEADER (NOVA)
// =================================================================

async function verificarEstadoLogin() {
    const token = sessionStorage.getItem('auth-token');
    const userNavContainer = document.getElementById('user');

    if (!userNavContainer) return;

    if (token) {
        // --- TENTA BUSCAR USUÁRIO ---
        try {
            const response = await fetch(`${API_URL}/usuarios/me`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (response.ok) {
                usuarioLogado = await response.json();

                // Atualiza o nome no Header
                const botaoUser = document.getElementById('botao-user');
                if (botaoUser) {
                    const nomeCompleto = usuarioLogado.nomeCompleto;
                    const partesNome = nomeCompleto.split(' ');
                    const nomeExibicao = partesNome.slice(0, 2).join(' ');
                    botaoUser.textContent = nomeExibicao;
                }
                userNavContainer.style.display = 'block';
            } else {
                throw new Error('Token inválido');
            }

        } catch (error) {
            console.error("Erro ao buscar usuário, tratando como deslogado:", error);
            sessionStorage.clear();
            usuarioLogado = null;
            mostrarBotaoLogin(userNavContainer);
        }
    } else {
        // --- ESTADO DESLOGADO ---
        usuarioLogado = null;
        mostrarBotaoLogin(userNavContainer);
    }
}

function mostrarBotaoLogin(container) {
    container.innerHTML = '';
    const loginLink = document.createElement('a');
    loginLink.href = '../pages/login.html';
    loginLink.textContent = 'Login';
    loginLink.className = 'btn';
    loginLink.style.width = '100%';
    loginLink.style.height = '100%';
    loginLink.style.borderRadius = '16px';
    loginLink.style.lineHeight = '1.5';
    container.appendChild(loginLink);
    container.style.display = 'block';
}

// =================================================================
// 3. FUNÇÕES DO CHAT (Backend)
// =================================================================

async function carregarDadosCabecalhoEvento() {
    try {
        const response = await fetch(`${API_URL}/eventos/${eventoIdAtual}`);
        if (response.ok) {
            const evento = await response.json();
            $('#informacoes-evento h3').text(evento.nomeEvent);
            $('#informacoes-evento h5').text(evento.nomeLocalEvent);
            if (evento.bannerEvent) {
                let src = evento.bannerEvent.startsWith('data:') ? evento.bannerEvent : `data:image/jpeg;base64,${evento.bannerEvent}`;
                $('.container-superior > img').attr('src', src);
            }
        }
    } catch (error) {
        console.error("Erro ao carregar evento:", error);
    }
}

async function carregarHistoricoChat() {
    // Se não tem token, o fetch pode falhar se o endpoint exigir auth.
    // Mas como liberamos no SecurityConfig, deve funcionar.
    // Passamos o token se existir, para garantir.
    const headers = {};
    const token = sessionStorage.getItem('auth-token');
    if (token) headers['Authorization'] = `Bearer ${token}`;

    try {
        const response = await fetch(`${API_URL}/eventos/${eventoIdAtual}/chat/historico`, {
            headers: headers
        });

        if (response.ok) {
            const historico = await response.json();
            const divChat = $('#chat');
            divChat.empty();

            historico.forEach(chatDto => {
                const msgData = {
                    id: chatDto.idComentario,
                    userId: chatDto.idUsuario,
                    nome: chatDto.nomeUsuario,
                    tempo: formatarData(chatDto.horario),
                    mensagem: chatDto.mensagem
                };
                const divComentario = formatarComentario(msgData);
                divChat.append(divComentario);

                if (chatDto.respostas && chatDto.respostas.length > 0) {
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
    if (!stompClient) {
        alert("Erro de conexão.");
        return;
    }
    if (!usuarioLogado) {
        alert("Você precisa estar logado.");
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
    console.log("Mensagem recebida:", msg);
    
    if (msg.idComentarioPai) {
        // É RESPOSTA
        console.log("É uma resposta para o comentário pai:", msg.idComentarioPai);
        
        const comentarioPai = $(`[data-id='${msg.idComentarioPai}']`);
        console.log("Comentário pai encontrado:", comentarioPai.length);
        
        if (comentarioPai.length) {
            let containerRespostas = comentarioPai.find('.container-respostas');
            
            // Se não existe container de respostas, cria um
            if (containerRespostas.length === 0) {
                console.log("Criando novo container de respostas");
                containerRespostas = $('<details>').addClass('container-respostas').attr('open', true);
                let summaryElement = $('<summary>').text('Ver respostas');
                containerRespostas.append(summaryElement);
                comentarioPai.append(containerRespostas);
            }

            // Cria a nova resposta
            const novaResposta = formatarResposta(
                msg.nomeUsuario, 
                'agora', 
                msg.mensagem
            );
            
            // Adiciona a resposta ao container
            containerRespostas.append(novaResposta);
            
            // Atualiza o contador no summary
            const totalRespostas = containerRespostas.find('.resposta-aninhada').length;
            containerRespostas.find('summary').text(`Ver ${totalRespostas} respostas`);
            
            console.log("Resposta adicionada com sucesso. Total:", totalRespostas);
        } else {
            console.error("Comentário pai NÃO encontrado para data-id:", msg.idComentarioPai);
            console.log("Todos os data-ids presentes:", $('.comentario').map((i, el) => $(el).attr('data-id')).get());
        }
    } else {
        // É COMENTÁRIO NOVO
        console.log("É um novo comentário raiz");
        const msgData = {
            id: Date.now(), 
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
// 4. FUNÇÕES VISUAIS E UTILITÁRIOS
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
    // Se não estiver logado, não deixa responder
    if (!usuarioLogado) return;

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
    console.log("=== ENVIAR NOVO COMENTÁRIO CHAMADO ===");
    console.log("Tipo de evento:", e.type);
    console.log("Tecla pressionada:", e.key);

    const inputEnviarComentario = $('#input-comentario');
    const comentarioNovo = inputEnviarComentario.val().trim();

    console.log("Texto do comentário:", comentarioNovo);
    console.log("Comentário para editar:", comentarioParaEditarId);

    if ((e.key === "Enter" || e.type === "click") && comentarioNovo.length > 0) {
        e.preventDefault();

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
            const paiID = labelResposta.attr('data-pai-id');
            enviarMensagemViaSocket(comentarioNovo, paiID);
            labelResposta.remove();
        } else {
            enviarMensagemViaSocket(comentarioNovo, null);
        }
        inputEnviarComentario.val("");
    }
}

function formatarComentario(comentarioData) {
    // Usa usuarioLogado real para decidir se mostra opções de edição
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

    // Só permite clicar em "Responder" se estiver logado
    if (usuarioLogado) {
        aResponder.on('click', function (e) {
            selecionarComentarioResposta.call(this, e);
        });
    } else {
        aResponder.hide(); // Esconde o botão responder se não estiver logado
    }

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
        let event = jQuery.Event("click");
        enviarNovoComentario(event);
    })
    divInputGroup.append(inputComentario, spanIcone);
    divRow.append(divInputGroup);

    return divRow;
}

// (Mantive para compatibilidade, mas o HTML já vem pronto ou vazio)
function carregarContainerComentarios() {
    let divContainerComentarios = $('<div>').attr('id', 'container-comentarios');
    let divChat = $('<div>').attr('id', 'chat');
    let divInputComentario = formatarInputComentario();
    divContainerComentarios.append(divChat, divInputComentario);
    return divContainerComentarios;
}

function carregarPaginaComentariosAoVivo() {
    let main = $('#main-content').empty();
    // A lógica de carregar detalhes agora é feita apenas preenchendo o HTML estático existente
    // Mas mantemos aqui caso o HTML venha vazio
    let containerSuperior = `
        <div class="container-superior">
            <img src="" alt="">
            <div id="informacoes-evento">
                <h3></h3>
                <h5></h5>
                <div id="status">
                    <div id="status-icone" style="background-color: green; border-radius: 50%; width: 12px; height: 12px;"></div>
                    <p>Ao Vivo</p>
                </div>
            </div>
        </div>`;

    main.append(containerSuperior);

    let containerComentarios = `
        <div id="container-comentarios">
            <div id="chat"></div>
            <div class="row g-3 justify-content-start" id="area-input-comentario">
                <div class="input-group comentario">
                    <input type="text" id="input-comentario" class="form-control" placeholder="Deixe seu comentário...">
                    <span class="input-group-text" style="cursor: pointer;"><i class="fa-solid fa-paper-plane"></i></span>
                </div>
            </div>
            <div id="aviso-login" class="text-center mt-3" style="display: none;">
                <p>Faça <a href="../pages/login.html">login</a> para comentar.</p>
            </div>
        </div>`;

    main.append(containerComentarios);

    // Reatribui os eventos ao novo HTML criado
    $('#input-comentario').on('keydown', function (e) {
        enviarNovoComentario(e);
    });
    $('.input-group-text').on('click', function (e) {
        let event = jQuery.Event("click");
        enviarNovoComentario(event);
    });
}

function formatarData(dataISO) {
    if (!dataISO) return 'agora';
    const data = new Date(dataISO);
    const agora = new Date();
    const diffMs = agora - data;
    const diffMins = Math.floor(diffMs / 60000);

    if (diffMins < 1) return 'agora';
    if (diffMins < 60) return `há ${diffMins} min`;
    const diffHoras = Math.floor(diffMins / 60);
    if (diffHoras < 24) return `há ${diffHoras} h`;

    return data.toLocaleDateString('pt-BR');
}

function rolarChatParaFinal() {
    const chat = $('#chat');
    if (chat.length) {
        chat.animate({ scrollTop: chat.prop("scrollHeight") }, 500);
    }
}