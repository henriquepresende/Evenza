// Variáveis para identificação de usuário e comntários serão alteradas pelo backend
const USUARIO_LOGADO_ID = 101;
let comentarioIdCounter = 1;
let comentarioParaExcluirId = null;
let comentarioParaEditarId = null;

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

// Função que cria o comentário de resposta enviado pelo usuário e retorna ele
function formatarResposta(nome, tempo, mensagem) {
    let divResposta = $('<div>').addClass('comentario-geral resposta-aninhada');

    let divHeader = $('<div>').addClass('header-comentario-geral');
    let h5Nome = $('<h5>').text(nome);
    let pTempo = $('<p>').text(tempo);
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
    const tituloComentario = comentarioDiv.find('h5').text();
    const textoComentario = comentarioDiv.find('> p').text();

    const comentarioPaiID = comentarioDiv.attr('data-id');

    const labelRespostaInput = $(`
            <div id="label-resposta" class="p-2 mb-2" data-pai-id="${comentarioPaiID}"> 
                <strong>${tituloComentario}</strong><span style="float:right; cursor:pointer;" id="cancelar-resposta">
                    <i class="fa-solid fa-xmark"></i>
                </span>
                <br>
                <span style="">${textoComentario}</span>
            </div>
        `);

    $('#container-comentarios .row').before(labelRespostaInput);
}

// Função mais complexa altera o comportamento de acordo com a situação (Comentário novo, resposta ou editar comentário)
function enviarNovoComentario(e) {

    const inputEnviarComentario = $('#input-comentario');
    const comentarioNovo = inputEnviarComentario.val().trim();

    if ((e.key === "Enter" || e.type === "click") && comentarioNovo.length > 0) {
        e.preventDefault();

        // Comportamento para edição do comentário selecionado pelo usuário, interrompe a execução do resto da função
        if (comentarioParaEditarId !== null) {
            
            const comentarioDiv = $(`[data-id='${comentarioParaEditarId}']`);

            comentarioDiv.find('> p').text(comentarioNovo);

            comentarioParaEditarId = null;
            inputEnviarComentario.attr('placeholder', 'Deixe seu comentário...'); // Restaura o placeholder

            if (e.key === "Enter") {
                 inputEnviarComentario.val("");
            }

            return; 
        }

        const labelResposta = $('#label-resposta');

        // Comportamento para caso o comentário seja uma resposta a outro
        if (labelResposta.length) {

            const paiID = labelResposta.attr('data-pai-id');

            const comentarioPai = $(`[data-id='${paiID}']`);

            let containerRespostas = comentarioPai.find('.container-respostas');

            if (containerRespostas.length === 0) {
                containerRespostas = $('<details>').addClass('container-respostas');
                let summaryElement = $('<summary>').text('Ver respostas (0)');
                containerRespostas.append(summaryElement);

                comentarioPai.append(containerRespostas);
            }

            const novaResposta = formatarResposta('Você', 'agora', comentarioNovo);

            containerRespostas.append(novaResposta);

            const totalRespostas = containerRespostas.find('.resposta-aninhada').length;
            containerRespostas.find('summary').text(`Ver ${totalRespostas} respostas `);


            labelResposta.remove();

        } else {
            // Comportamento para caso o comentário seja um novo comentário
            const novoComentarioData = {
                id: comentarioIdCounter++,
                userId: USUARIO_LOGADO_ID,
                nome: 'Você',
                tempo: 'agora',
                mensagem: comentarioNovo
            };
            const divComentarioUsuario = formatarComentario(novoComentarioData);
            $('#chat').append(divComentarioUsuario);
            const chat = $('#chat');
            chat.scrollTop(chat.prop('scrollHeight'));
        }

        inputEnviarComentario.val("")


    }
}
// ------------------------------- Funções de formatação da página -----------------------------------------------------------
function formatarInformacoesEvento() {
    let divInformacoes = $('<div>').attr('id', 'informacoes-evento');
    let h3Titulo = $('<h3>').text('Dominguinho');
    let h5Local = $('<h5>').text('Belo Horizonte, MG');

    let divStatus = $('<div>').attr('id', 'status');
    let divStatusIcone = $('<div>').attr('id', 'status-icone').css({
        'background-color': 'green',
        'border-radius': '50%',
        'width': '12px',
        'height': '12px'
    });
    let pStatusTempo = $('<p>').text('Faltam 1 hora');

    divStatus.append(divStatusIcone, pStatusTempo);
    divInformacoes.append(h3Titulo, h5Local, divStatus);

    return divInformacoes;
}

function carregarDetalhesEvento() {
    let divContainerSuperior = $('<div>').addClass('container-superior');

    // Imagem do evento
    let imgEvento = $('<img>').attr('src', '../assets/img/dominguinho.jpg').attr('alt', '');

    let divInformacoes = formatarInformacoesEvento();

    divContainerSuperior.append(imgEvento, divInformacoes);

    return divContainerSuperior;
}

// Função de criação de comentário, adaptando a formatação de acordo com o id do usuário atrelado a ele
function formatarComentario(comentarioData) {

    let isUsuarioLogado = comentarioData.userId === USUARIO_LOGADO_ID;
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

    let spanIcone = $('<span>').addClass('input-group-text').html('<i class="fa-solid fa-paper-plane"></i>');
    spanIcone.on('click', function (e) {
        enviarNovoComentario(e)
    })
    divInputGroup.append(inputComentario, spanIcone);
    divRow.append(divInputGroup);

    return divRow;
}

// Função para criação do container de comentários, além da definição dos dados mockados para simular backend
function carregarContainerComentarios() {
    let divContainerComentarios = $('<div>').attr('id', 'container-comentarios');
    let divChat = $('<div>').attr('id', 'chat');

    const mockComentarios = [
        { id: comentarioIdCounter++, userId: 201, nome: 'Maria Silva', tempo: 'há 23 min', mensagem: 'Evento ta sensacional' },
        { id: comentarioIdCounter++, userId: 202, nome: 'Pedro Alvez', tempo: 'há 18 min', mensagem: 'Gostei da estrutura do local' },

        { id: comentarioIdCounter++, userId: USUARIO_LOGADO_ID, nome: 'João Prado', tempo: 'há 15 min', mensagem: 'Que dia, pessoal!' },
        { id: comentarioIdCounter++, userId: 203, nome: 'Lucas Ferreira', tempo: 'há 10 min', mensagem: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut, nostrum quia ipsa dolor praesentium a fuga expedita suscipit facilis porro facere laborum iusto modi, magnam sequi quam maxime delectus temporibus!' },
        { id: comentarioIdCounter++, userId: 204, nome: 'Ana Costa', tempo: 'há 5 min', mensagem: 'Que legal!' },
    ];

    mockComentarios.forEach(comentario => {
        divChat.append(formatarComentario(comentario));
    });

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

$(document).ready(function () {
    if ($('#main-content').length) {
        carregarPaginaComentariosAoVivo();
        $('body').append(formatarModalExcluirComentario())
    }

    $('#container-comentarios').on('click', '#cancelar-resposta', function () {
        $('#label-resposta').remove();

    });
    $('#modalExcluirComentario').on('click', '.excluir', function () {
        excluirComentario(comentarioParaExcluirId);
    });

})