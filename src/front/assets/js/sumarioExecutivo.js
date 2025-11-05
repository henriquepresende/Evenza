// === 1. Funções do Modal (Sem Mudanças) ===
function formatarModalExcluirEvento() {
    const modal = $('<div>').addClass('modal fade').attr({
        'id': 'modalExcluirEvento',
        'tabindex': '-1',
        'aria-labelledby': 'modalExcluirEventoLabel',
        'aria-hidden': 'true'
    });
    const modalDialog = $('<div>').addClass('modal-dialog modal-dialog-centered');
    const modalContent = $('<div>').addClass('modal-content');
    const modalHeader = $('<div>').addClass('modal-header');
    const modalBody = $('<div>').addClass('modal-body');
    const modalFooter = $('<div>').addClass('modal-footer');
    const modalTitle = $('<h4>').addClass('modal-title').attr('id', 'modalExcluirEventoLabel').text('Excluir Evento?');
    const closeBtnHeader = $('<button>').addClass('btn-close').attr({
        'type': 'button',
        'data-bs-dismiss': 'modal',
        'aria-label': 'Close'
    });
    const mensagem = $('<p>').addClass('text-center').html('Voce tem certeza que quer excluir seu evento? <br>Todo os dados relacionados a ele serão deletados')
    modalBody.append(mensagem);
    const closeBtnFooter = $('<button>').addClass('btn btn-secondary mx-auto excluir').attr('data-bs-dismiss', 'modal').text('Excluir Evento');
    modalHeader.append(modalTitle, closeBtnHeader);
    modalFooter.append(closeBtnFooter);
    modalContent.append(modalHeader, modalBody, modalFooter);
    modalDialog.append(modalContent);
    modal.append(modalDialog);
    return modal;
}

// === 2. Título e Botões (MODIFICADO) ===
function formatarContainerTitulo(eventoId) {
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
    let editarBtn = $('<button>').addClass('salvar btn btn-primary').attr('type', 'button').text('Editar Evento');
    editarBtn.on('click', function() {
        if (eventoId) {
            window.location.href = `editarEvento.html?id=${eventoId}`; 
        } else {
            alert("Não foi possível encontrar o ID do evento para editar.");
        }
    });

    let apagarBtn = $('<button>').addClass('apagar btn btn-primary').attr({
        'type': 'button', // Mudei de 'submit' para 'button'
        'data-bs-toggle': 'modal',
        'data-bs-target': '#modalExcluirEvento'
        }).text('Apagar Evento');
    
    botoesDiv.append(editarBtn, apagarBtn);
    containerTitulo.append(tituloDiv, botoesDiv);
    return containerTitulo;
}

// === 3. Detalhes do Evento (Sem Mudanças) ===
function formatarContainerDetalhes() {
    let containerDetalhes = $('<div>').attr('id', 'container-detalhes');
    let h2 = $('<h2>').text('Detalhes do Evento');
    let estatisticasDiv = $('<div>').attr('id', 'estatisticas-evento');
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

// === 4. Gráfico (Sem Mudanças) ===
function formatarGrafico() {
    let graficoDiv = $('<div>').attr('id', 'grafico');
    let h2 = $('<h2>').text('Vendas de Ingressos');
    let canvas = $('<canvas>').attr('id', 'graficoVendas');
    graficoDiv.append(h2, canvas);
    return graficoDiv;
}

// === 5. Carga da Página (MODIFICADO) ===
function carregarPaginaSumarioExecutivo() {
    const urlParams = new URLSearchParams(window.location.search);
    const eventoId = urlParams.get('id');

    if ($('main').attr('id') === 'main-content') {
        let main = $('#main-content').empty();
        main.append(formatarContainerTitulo(eventoId), formatarContainerDetalhes(), formatarGrafico());
        desenharGrafico();
    }
}

// === 6. Desenhar Gráfico (Sem Mudanças) ===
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
                y: { beginAtZero: true },
                x: {}
            }
        }
    });
}

// === 7. Document Ready (MODIFICADO) ===
$(document).ready(function() {
    carregarPaginaSumarioExecutivo();
    const urlParams = new URLSearchParams(window.location.search);
    const eventoId = urlParams.get('id');
    $('body').append(formatarModalExcluirEvento(eventoId));
});