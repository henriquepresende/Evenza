//-------------------------------------- Função utilidade para criação de máscaras ------------------------------
function configurarTodasAsMascaras() {

    VMasker($('.cpf-input')).maskPattern('999.999.999-99');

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

    if(id === 'CPF')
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
        type: 'submit',
        class: 'btn btn-primary'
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
    
});