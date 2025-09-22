function formatarModalExcluirEvento() {
    const modal = $('<div>').addClass('modal fade').attr({
        'id': 'modalExcluirEvento',
        'tabindex': '-1',
        'aria-labelledby': 'modalExcluirEventoLabel',
        'aria-hidden': 'true'
    });

    const modalDialog = $('<div>').addClass('modal-dialog modal-xl modal-dialog-centered');
    const modalContent = $('<div>').addClass('modal-content');
    const modalHeader = $('<div>').addClass('modal-header');
    const modalBody = $('<div>').addClass('modal-body');
    const modalFooter = $('<div>').addClass('modal-footer');

    const modalTitle = $('<h3>').addClass('modal-title').attr('id', 'modalExcluirEventoLabel').text('Criar ingresso');
    const closeBtnHeader = $('<button>').addClass('btn-close').attr({
        'type': 'button',
        'data-bs-dismiss': 'modal',
        'aria-label': 'Close'
    });

    const form = $('<form>').attr('id', 'formIngresso');

    // Primeira linha de inputs (título, quantidade, valor)
    const rowInputsPrincipais = $('<div>').addClass('row gx-2 mb-5');
    const formGroupNome = $('<div>').addClass('mb-3 col-5');
    const labelNome = $('<label>').addClass('form-label').attr('for', 'NomeIngresso').text('Título do ingresso');
    const inputNome = $('<input>').addClass('form-control').attr({
        'type': 'text',
        'id': 'NomeIngresso',
        'placeholder': 'Ingresso único, Meia-Entrada, VIP, etc.'
    });
    formGroupNome.append(labelNome, inputNome);

    const formGroupQuantidade = $('<div>').addClass('mb-3 col-3');
    const labelQuantidade = $('<label>').addClass('form-label').attr('for', 'quantidadeIngresso').text('Quantidade Ingressos');
    const inputQuantidade = $('<input>').addClass('form-control').attr({
        'type': 'text',
        'id': 'quantidadeIngresso',
        'placeholder': 'Ex: 100'
    });
    formGroupQuantidade.append(labelQuantidade, inputQuantidade);

    const formGroupValor = $('<div>').addClass('mb-3 col-2');
    const labelValor = $('<label>').addClass('form-label').attr('for', 'valorIngresso').text('Valor do Ingresso');
    const inputValor = $('<input>').addClass('form-control money-input').attr({
        'type': 'text',
        'id': 'valorIngresso',
        'placeholder': 'R$',
    });
    formGroupValor.append(labelValor, inputValor);

    const divValorTotalIngresso = $('<div>').addClass('mb-3 col-2 d-flex flex-column justify-content-end');
    const labelValorTotal = $('<label>').addClass('form-label').text('Total do Ingresso');
    const valorTotalIngresso = $('<input>').addClass('form-control').attr({
        'id': 'valorTotalIngresso',
        'type': 'text',
        'readonly': true,
        'placeholder': 'R$ 0,00'
    });
    divValorTotalIngresso.append(labelValorTotal, valorTotalIngresso);
    rowInputsPrincipais.append(formGroupNome, formGroupQuantidade, formGroupValor, divValorTotalIngresso);
    
    // Segunda linha de inputs (datas e horários) - Agora dentro de uma div
    const rowPeriodoVenda = $('<div>').addClass('row g-4 justify-content-start');
    const tituloDuracaoIngressos = $('<h5>').attr('id', 'titulo-segunda-secao-modal').text('Período de Venda do Ingresso: ');

    const inputsPeriodo = [{
        placeholder: 'Data Inicio',
        type: 'date'
    }, {
        placeholder: 'Horário Inicio',
        type: 'text',
        class: 'col-2 mb-3 data-inicio ',
        isTimeInput: true
    }, {
        placeholder: 'Data Fim',
        type: 'date'
    }, {
        placeholder: 'Horário Fim',
        type: 'text',
        isTimeInput: true
    }];

    inputsPeriodo.forEach(inputData => {
        let col = $('<div>').addClass('col-2 mb-3');
        if (inputData.class) {
            col.addClass(inputData.class);
        }
        let input = $('<input>').attr({
            type: 'text',
            class: 'form-control',
            placeholder: inputData.placeholder
        });

        if (inputData.type === 'date') {
            input.attr('onfocus', "(this.type='date')");
        }
        if (inputData.isTimeInput) {
            input.addClass('time-input');
        }

        col.append(input);
        rowPeriodoVenda.append(col);
    });

    form.append(rowInputsPrincipais, tituloDuracaoIngressos, rowPeriodoVenda);
    modalBody.append(form);

    inputValor.on('change', function () {
        let valor = $(this).val();
        let valorNumerico = parseFloat(valor.replace('R$', '').replace('.', '').replace(',', '.')) || 0;
        let valorTotal = valorNumerico * 1.05;
        valorTotalIngresso.val(`R$ ${valorTotal.toFixed(2).replace('.', ',').replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1.')}`);
    });

    const closeBtnFooter = $('<button>').addClass('btn btn-secondary').attr('data-bs-dismiss', 'modal').text('Cancelar');
    const saveBtnFooter = $('<button>').addClass('btn btn-primary').attr('type', 'button').text('Criar ingresso').on('click',criarCardIngresso);

    modalHeader.append(modalTitle, closeBtnHeader);
    modalFooter.append(closeBtnFooter, saveBtnFooter);
    modalContent.append(modalHeader, modalBody, modalFooter);
    modalDialog.append(modalContent);
    modal.append(modalDialog);

    return modal;
}

// Função para criar o título principal da página e botões
function formatarContainerTitulo() {
    let containerTitulo = $('<div>').addClass('container-titulo');
    let tituloDiv = $('<div>').attr('id', 'titulo');
    let h1 = $('<h1>').text('Projeto X Night Market');
    let subtitulosDiv = $('<div>').attr('id', 'subtitulos');
    let calendarIcon = $('<i>').addClass('fa-regular fa-calendar');
    let dataP = $('<p>').text('Terça-Feira 12/11/2026');
    let locationIcon = $('<i>').addClass('fa-solid fa-location-dot');
    let enderecoP = $('<p>').text('Rua Antonio Bandeira, BH');
    subtitulosDiv.append(calendarIcon, dataP, locationIcon, enderecoP);
    tituloDiv.append(h1, subtitulosDiv);

    let botoesDiv = $('<div>').attr('id', 'botoes');
    let editarBtn = $('<button>').addClass('salvar btn btn-primary').attr({
        'type': 'submit',
        'data-bs-toggle': 'modal',
        'data-bs-target': '#modalExcluirEvento'
        })
        .text('Editar Evento');
    let apagarBtn = $('<button>').addClass('apagar btn btn-primary').attr('type', 'submit').text('Apagar Evento');
    botoesDiv.append(editarBtn, apagarBtn);

    containerTitulo.append(tituloDiv, botoesDiv);
    return containerTitulo;
}

// Função para criar a seção de detalhes do evento e estatísticas
function formatarContainerDetalhes() {
    let containerDetalhes = $('<div>').attr('id', 'container-detalhes');
    let h2 = $('<h2>').text('Detalhes do Evento');
    let estatisticasDiv = $('<div>').attr('id', 'estatisticas-evento');

    // Dados das estatísticas
    let dadosEstatisticos = {
        'Status': 'Publicado',
        'Visualizações a sua página': '450',
        'Total Vendido': 'R$ 3601,12',
        'Total a Receber': 'R$ 2891,56'
    };

    $.each(dadosEstatisticos, function(key, value) {
        let div = $('<div>').attr('id', key.toLowerCase().replace(/\s/g, '').replace('á', 'a'));
        let h3 = $('<h3>').text(key);
        let p = $('<p>').text(value);
        div.append(h3, p);
        estatisticasDiv.append(div);
    });

    containerDetalhes.append(h2, estatisticasDiv);
    return containerDetalhes;
}

// Função para criar a seção do gráfico
function formatarGrafico() {
    let graficoDiv = $('<div>').attr('id', 'grafico');
    let h2 = $('<h2>').text('Vendas de Ingressos');
    let canvas = $('<canvas>').attr('id', 'graficoVendas');
    graficoDiv.append(h2, canvas);
    return graficoDiv;
}

// Função principal para carregar todo o conteúdo na página
function carregarPaginaSumarioExecutivo() {
    if ($('main').attr('id') === 'main-content') {
        let main = $('#main-content').empty();
        main.append(formatarContainerTitulo(), formatarContainerDetalhes(), formatarGrafico());
        // Chama a função para desenhar o gráfico após a criação do canvas
        desenharGrafico();
    }
}

// Função para desenhar o gráfico de vendas
function desenharGrafico() {
    const labels = ['1/8', '2/8', '3/8', '4/8', '5/8', '6/8', '7/8'];
    const data = [50, 45, 60, 30, 75, 55, 90];

    const ctx = $('#graficoVendas')[0].getContext('2d');

    new Chart(ctx, {
        type: 'line', 
        data: {
            labels: labels,
            datasets: [{
                label: 'Vendas',
                data: data,
                backgroundColor: 'rgba(31, 64, 97, 0.2)',
                borderColor: '#1F4061',
                borderWidth: 2,
                fill: true
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                },
                x: {}
            }
        }
    });
}

// Quando o documento estiver pronto, executa a função para carregar a página
$(document).ready(function() {
    carregarPaginaSumarioExecutivo();
    
    $('body').append(formatarModalExcluirEvento);
});