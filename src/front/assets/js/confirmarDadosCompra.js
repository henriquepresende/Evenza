//-------------------------------------- Função utilidade para criação de máscaras ------------------------------
function configurarTodasAsMascaras() {

    VMasker($('.cpf-input')).maskPattern('999.999.999-99');

}

//-------------------------------------- Função Criação do Modal de confirmação de compra ------------------------------
function copiarPix() {
    const chavePixInput = $('#pixKey');
    const textoACopiar = chavePixInput.val();
    const botaoCopiar = $('.copy-btn');

    navigator.clipboard.writeText(textoACopiar).then(() => {

        botaoCopiar.html('<i class="fa-solid fa-check"></i>').css('color', '#28a745');

        setTimeout(() => {
            botaoCopiar.html('<i class="fa-regular fa-copy"></i>').css('color', '');
        }, 2000);
    }).catch(err => {
        console.error('Erro ao copiar o texto: ', err);
    });
}

function formatarModalConfirmarCompra() {
    const modal = $('<div>').addClass('modal fade').attr({
        'id': 'modalConfirmarCompra',
        'tabindex': '-1',
        'aria-labelledby': 'modalConfirmarCompraLabel',
        'aria-hidden': 'true'
    });

    const modalDialog = $('<div>').addClass('modal-dialog modal-dialog-centered');
    const modalContent = $('<div>').addClass('modal-content');
    const modalHeader = $('<div>').addClass('modal-header');
    const modalBody = $('<div>').addClass('modal-body');
    const modalFooter = $('<div>').addClass('modal-footer');

    const modalTitle = $('<h4>').addClass('modal-title').attr('id', 'modalConfirmarCompraLabel').text('Confirmar Pagamento');
    const closeBtnHeader = $('<button>').addClass('btn-close').attr({
        'type': 'button',
        'data-bs-dismiss': 'modal',
        'aria-label': 'Close'
    });

    const imagemQrCode = $('<img>').attr({
        'src': '../assets/img/QRcodeBase.png',
        'id': 'img-qrcode'
    })

    const copyContainer = $('<div>').addClass('copy-text-box');
    const pixInput = $('<input>').attr({
        type: 'text',
        id: 'pixKey',
        value: '00020126580014br.gov.bcb.pix0136a6d6-8888-4444-9999-123456789abc5204000053039865802BR5913NOME COMPLETO6009SAO PAULO62070503***6304ABCD',
        readonly: true
    });
    const botaoCopiar = $('<button>').addClass('copy-btn').attr('id', 'copyBtn').on('click', copiarPix);
    const iconeCopiar = $('<i>').addClass('fa-regular fa-copy');
    botaoCopiar.append(iconeCopiar);
    copyContainer.append(pixInput, botaoCopiar);

    const mensagem = $('<p>').addClass('text-center').html('Para concluir seu pagamento realize o pagamento pix <br> e clique em "Confirmar Compra".')

    modalBody.append(mensagem, imagemQrCode, copyContainer);

    const closeBtnFooter = $('<button>').addClass('btn btn-secondary mx-auto compra').attr('data-bs-dismiss', 'modal').text('Confirmar Compra');

    modalHeader.append(modalTitle, closeBtnHeader);
    modalFooter.append(closeBtnFooter);
    modalContent.append(modalHeader, modalBody, modalFooter);
    modalDialog.append(modalContent);
    modal.append(modalDialog);

    return modal;
}

//--------------------------------- Função auxiliar para criar um campo de input (rótulo + input) -----------------
function formatarInput(id, labelText, value) {
    let rowDiv = $('<div>').addClass('row mb-3');
    let label = $('<label>').attr('for', '#' + id).text(labelText);
    let input = $('<input>').attr({
        type: 'text',
        class: 'form-control',
        id: id,
        'aria-label': labelText,
        value: value,
    });

    if (id === 'CPF')
        input.addClass('cpf-input')
    return rowDiv.append(label, input);
}

//---------------------------- Seção de Valores (Valor do Ingresso e Total) --------------------------------------
function formatarSecaoValores() {
    let valorIngressosDiv = $('<div>').attr('id', 'valor-ingressos');

    let valorBrutoDiv = $('<div>').attr('id', 'valor-bruto').append(
        $('<h3>').text('Valor do Ingresso:'),
        $('<p>').text('R$ 60,00 + 5,00(taxa de serviço)')
    );

    let valorComTaxaDiv = $('<div>').attr('id', 'valor-com-taxa').append(
        $('<h3>').text('Valor Total:'),
        $('<p>').text('R$ 65,00')
    );

    return valorIngressosDiv.append(valorBrutoDiv, valorComTaxaDiv);
}

// -------------------------- Seção de Informações do Comprador -------------------------------------------------
function formatarSecaoInformacoes() {
    let infoIngressoDiv = $('<div>').addClass('informacoes-ingresso');
    let containerEventoDiv = $('<div>').attr('id', 'container-evento');

    // Inputs (Nome, E-Mail, CPF)
    let inputNome = formatarInput('nome', 'Nome', 'João Prado Campos');
    let inputEmail = formatarInput('email', 'E-Mail', 'joajoajo@gmail.com');
    let inputCPF = formatarInput('CPF', 'CPF', '031.121.222-55');


    containerEventoDiv.append(inputNome, inputEmail, inputCPF);
    return infoIngressoDiv.append(containerEventoDiv);
}

// ----------------------------------- Botão de Pagamento -------------------------------------------------------
function formatarBotaoPagamento() {
    let rowDiv = $('<div>').addClass('row g-3');
    let dGridDiv = $('<div>').addClass('d-grid col-12');
    let button = $('<button>').attr({
        'type': 'submit',
        'data-bs-toggle': 'modal',
        'data-bs-target': '#modalConfirmarCompra',
        'id': 'botao-pagamento'
    }).text('Ir para o Pagamento');

    return rowDiv.append(dGridDiv.append(button));
}

// ----------------------------------------------- Montagem da página ------------------------------
function carregarConteudoMain() {
    let main = $('#main-content');

    if (main.length) {

        main.empty();

        let container = $('<div>').addClass('container');
        let titulo = $('<h1>').addClass('text-center').text('Confirmar Dados');

        container.append(
            titulo,
            formatarSecaoValores(),
            formatarSecaoInformacoes(),
            formatarBotaoPagamento()
        );

        main.append(container);
    }

    configurarTodasAsMascaras();
}


$(document).ready(function () {
    carregarConteudoMain();

    $('body').append(formatarModalConfirmarCompra);

});