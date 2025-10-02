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

    const closeBtnFooter = $('<button>').addClass('btn btn-secondary mx-auto excluir').attr('data-bs-dismiss', 'modal').text('Excluir Evento');

    modalHeader.append(modalTitle, closeBtnHeader);
    modalFooter.append(closeBtnFooter);
    modalContent.append(modalHeader, modalBody, modalFooter);
    modalDialog.append(modalContent);
    modal.append(modalDialog);

    return modal;
}

function responderComentario(e) {

    e.preventDefault();

    const comentarioDiv = $(this).closest('.comentario-geral'); // sobe até o bloco do comentário
    const tituloComentario = comentarioDiv.find('.header-comentario-geral h5').text();
    const textoComentario = comentarioDiv.find('> p').text();

    $('#label-resposta').remove();

    const labelRespostaInput = $(`
            <div id="label-resposta" class="p-2 mb-2" >
                <strong>${tituloComentario}</strong><span style="float:right; cursor:pointer;" id="cancelar-resposta">
                    <i class="fa-solid fa-xmark"></i>
                </span>
                <br>
                <span style="">${textoComentario}</span>
            </div>
        `);



    $('.comentario').before(labelRespostaInput);

    $('#container-comentarios').on('click', '#cancelar-resposta', function () {
        $('#label-resposta').remove();
    });
}

function criarComentarioUsuario(e) {

    const inputEnviarComentario = $('#input-comentario');

    if (e.key === "Enter" || e === "click") {
        e.preventDefault();

        const comentarioNovo = inputEnviarComentario.val();

        const divComentarioUsuario = $('<div>').addClass('comentario-usuario');
        const divHeaderComentario = $('<div>').addClass('header-comentario-usuario');
        const tituloComentario = $('<h5>').text("Você");
        const horarioComentario = $('<p>').text("há 23 min")

        const dropupDiv = $('<div>').addClass('dropup-center dropup');
        const button = $('<button>').addClass('btn').attr({
            'type': 'button',
            'data-bs-toggle': 'dropdown',
            'aria-expanded': 'false'
        });
        const buttonIcon = $('<i>').addClass('fa-solid fa-ellipsis-vertical');
        button.append(buttonIcon);

        const dropdownMenu = $('<ul>').addClass('dropdown-menu');
        const itemEditar = $('<li>');
        const linkEditar = $('<a>').addClass('dropdown-item').attr('href', '#');
        const iconEditar = $('<i>').addClass('fa-solid fa-pen');
        linkEditar.append(iconEditar).append(' Editar Comentário');
        itemEditar.append(linkEditar);
        const itemExcluir = $('<li>');
        const linkExcluir = $('<a>').addClass('dropdown-item').attr('href', '#');
        const iconExcluir = $('<i>').addClass('fa-solid fa-trash');
        linkExcluir.append(iconExcluir).append(' Excluir Comentário');
        itemExcluir.append(linkExcluir);

        dropdownMenu.append(itemEditar, itemExcluir);
        dropupDiv.append(button, dropdownMenu);

        divHeaderComentario.append(tituloComentario, horarioComentario, dropupDiv)

        divComentarioUsuario.append(divHeaderComentario, comentarioNovo)
        $('#chat').append(divComentarioUsuario);

        inputEnviarComentario.val(" ")
    }

}

function formatarInformacoesEvento() {
    let divInformacoes = $('<div>').attr('id', 'informacoes-evento');
    let h3Titulo = $('<h3>').text('Dominguinho');
    let h5Local = $('<h5>').text('Belo Horizonte, MG');

    let divStatus = $('<div>').attr('id', 'status');
    // Ícone de status (verde)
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

function formatarComentarioGeral(nome, tempo, mensagem) {
    let divComentario = $('<div>').addClass('comentario-geral');

    let divHeader = $('<div>').addClass('header-comentario-geral');
    let h5Nome = $('<h5>').text(nome);
    let pTempo = $('<p>').text(tempo);
    divHeader.append(h5Nome, pTempo);

    let pMensagem = $('<p>').text(mensagem);
    let aResponder = $('<a>').attr('href', '#').text('Responder');
    aResponder.on('click', function (e) {
        responderComentario.call(this, e);
    });

    if (nome === 'João Prado' && tempo === 'há 23 min') {
        divComentario.append(divHeader, pMensagem, aResponder, $('<div>').attr('id', 'repostas'));
    } else {
        divComentario.append(divHeader, pMensagem, aResponder);
    }

    return divComentario;
}

function formatarComentarioUsuario(mensagem) {
    let divComentario = $('<div>').addClass('comentario-usuario');

    let divHeader = $('<div>').addClass('header-comentario-usuario');
    let h5Nome = $('<h5>').text('Você');
    let pTempo = $('<p>').text('há 23 min');

    // Dropdown de opções
    let divDropup = $('<div>').addClass('dropup-center dropup');
    let btnOpcoes = $('<button>').addClass('btn').attr({
        'type': 'button',
        'data-bs-toggle': 'dropdown',
        'aria-expanded': 'false'
    }).html('<i class="fa-solid fa-ellipsis-vertical"></i>');

    let ulDropdown = $('<ul>').addClass('dropdown-menu');
    let liEditar = $('<li>').append($('<a>').addClass('dropdown-item').attr('href', '#').html('<i class="fa-solid fa-pen"></i>Editar Comentário'));
    let liExcluir = $('<li>').append($('<a>').addClass('dropdown-item').attr('href', '#').html('<i class="fa-solid fa-trash"></i>Excluir Comentário'));
    liExcluir.on('click', function (e) {
        e.preventDefault(); // Evita que a página role ou o link seja seguido
        // Exibe o modal pelo seu ID
        $('#modalExcluirComentario').modal('show'); 
    });

    ulDropdown.append(liEditar, liExcluir);

    divDropup.append(btnOpcoes, ulDropdown);
    divHeader.append(h5Nome, pTempo, divDropup);

    let pMensagem = $('<p>').text(mensagem);
    divComentario.append(divHeader, pMensagem);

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
        criarComentarioUsuario(e);
    })

    let spanIcone = $('<span>').addClass('input-group-text').html('<i class="fa-solid fa-paper-plane"></i>');
    spanIcone.on('click', function (e) {
        criarComentarioUsuario(e)
    })
    divInputGroup.append(inputComentario, spanIcone);
    divRow.append(divInputGroup);

    return divRow;
}

function carregarContainerComentarios() {
    let divContainerComentarios = $('<div>').attr('id', 'container-comentarios');
    let divChat = $('<div>').attr('id', 'chat');

    // Exemplos de comentários gerais
    divChat.append(formatarComentarioGeral('João Prado', 'há 23 min', 'Evento ta sensacional'));
    divChat.append(formatarComentarioGeral('João Prado', 'há 23 min', 'Evento ta sensacional'));
    divChat.append(formatarComentarioGeral('João Prado', 'há 23 min', 'Evento ta sensacional'));
    divChat.append(formatarComentarioGeral('João Prado', 'há 23 min', 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut, nostrum quia ipsa dolor praesentium a fuga expedita suscipit facilis porro facere laborum iusto modi, magnam sequi quam maxime delectus temporibus!'));
    divChat.append(formatarComentarioGeral('João Prado', 'há 23 min', 'Evento ta sensacional'));
    divChat.append(formatarComentarioGeral('João Prado', 'há 23 min', 'Evento ta sensacional'));
    divChat.append(formatarComentarioGeral('João Prado', 'há 23 min', 'Evento ta sensacional'));

    // Exemplo de comentário do usuário (Você)
    divChat.append(formatarComentarioUsuario('Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut, nostrum quia ipsa dolor praesentium a fuga expedita suscipit facilis porro facere laborum iusto modi, magnam sequi quam maxime delectus temporibus!'));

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

$(document).ready(function () {
    if ($('#main-content').length) {
        carregarPaginaComentariosAoVivo();
        $('body').append(formatarModalExcluirComentario())
    }
})