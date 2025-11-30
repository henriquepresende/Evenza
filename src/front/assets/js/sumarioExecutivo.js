// sumarioExecutivo.js
const API_URL = 'http://localhost:8080';
let chartInstance = null;
let dadosViews = [];
let dadosVendas = [];

// --------------------- Funções do Modal ---------------------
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
    const mensagem = $('<p>').addClass('text-center').html('Voce tem certeza que quer excluir seu evento? <br>Todo os dados relacionados a ele serão deletados');
    modalBody.append(mensagem);
    const closeBtnFooter = $('<button>')
        .addClass('btn btn-danger mx-auto excluir')
        .attr({
            'data-bs-dismiss': 'modal',
            'type': 'button'
        })
        .text('Excluir Evento');
    modalHeader.append(modalTitle, closeBtnHeader);
    modalFooter.append(closeBtnFooter);
    modalContent.append(modalHeader, modalBody, modalFooter);
    modalDialog.append(modalContent);
    modal.append(modalDialog);
    return modal;
}

// --------------------- Título e Botões ---------------------
// agora recebe o objeto 'evento' (ou null) para preencher dinamicamente
function formatarContainerTitulo(evento) {
    let containerTitulo = $('<div>').addClass('container-titulo d-flex justify-content-between align-items-start mb-4');
    let tituloDiv = $('<div>').attr('id', 'titulo');
    let h1 = $('<h1>').text(evento?.nomeEvent || '— Nome do Evento —');
    let subtitulosDiv = $('<div>').attr('id', 'subtitulos').addClass('d-flex gap-3 align-items-center mt-2');

    let calendarIcon = $('<i>').addClass('fa-regular fa-calendar');
    let dataP = $('<p>').addClass('mb-0').text(evento?.inicioEvento ? formatarDataHora(evento.inicioEvento) : 'Data não informada');

    let locationIcon = $('<i>').addClass('fa-solid fa-location-dot');
    let enderecoP = $('<p>').addClass('mb-0').text(evento?.endereco ? resumoEndereco(evento.endereco) : 'Endereço não informado');

    subtitulosDiv.append(calendarIcon, dataP, locationIcon, enderecoP);
    tituloDiv.append(h1, subtitulosDiv);

    let botoesDiv = $('<div>').attr('id', 'botoes').addClass('d-flex gap-2');
    let editarBtn = $('<button>').addClass('salvar btn btn-primary').attr('type', 'button').text('Editar Evento');
    editarBtn.on('click', function () {
        if (evento && evento.idEvent) {
            window.location.href = `editarEvento.html?id=${evento.idEvent}`;
        } else {
            alert("Não foi possível encontrar o ID do evento para editar.");
        }
    });

    let apagarBtn = $('<button>').addClass('apagar btn btn-outline-danger').attr({
        'type': 'button',
        'data-bs-toggle': 'modal',
        'data-bs-target': '#modalExcluirEvento'
    }).text('Apagar Evento');

    botoesDiv.append(editarBtn, apagarBtn);
    containerTitulo.append(tituloDiv, botoesDiv);
    return containerTitulo;
}

// --------------------- Detalhes do Evento ---------------------
function formatarContainerDetalhes(evento, estatisticas) {
    let containerDetalhes = $('<div>').attr('id', 'container-detalhes').addClass('mb-4');
    let h2 = $('<h2>').text('Detalhes do Evento');
    let estatisticasDiv = $('<div>').attr('id', 'estatisticas-evento').addClass('d-flex flex-wrap gap-3');

    const statusEvento = evento?.statusEventoADM || 'Desconhecido';

    // Os dados para os cards
    let dadosEst = {
        'Status': statusEvento, // Usando a variável definida acima
        'Visualizações a sua página': estatisticas?.visualizacoes ?? '—',
        'Total Vendido': estatisticas?.totalVendidoFormatted ?? 'R$ 0,00',
        'Total a Receber': estatisticas?.totalAReceberFormatted ?? 'R$ 0,00'
    };

    $.each(dadosEst, function (key, value) {
        let idKey = key.toLowerCase().replace(/\s/g, '').replace('á', 'a').replace(/[^\w-]/g, '');
        let div = $('<div>').attr('id', idKey).addClass('estatistica-card p-3 bg-light rounded');
        let h3 = $('<h3>').text(key).css({ 'fontSize': '14px', 'margin': '0 0 6px 0' });

        if (key === 'Status') {

            // 1. O container para a bola e o texto
            let conteudoStatus = $('<div>').css({
                'display': 'flex',
                'alignItems': 'center'
            });

            // 2. A "bola" (span)
            let statusBola = $('<span>').css({
                'display': 'inline-block',
                'width': '12px',
                'height': '12px',
                'borderRadius': '50%',
                'marginRight': '8px',
                'flexShrink': '0'
            });

            if (value === 'ATIVO') {
                statusBola.css('backgroundColor', 'green');
            } else if (value === 'EM_ANDAMENTO') {
                statusBola.css('backgroundColor', 'yellow');
            } else {
                statusBola.css('backgroundColor', 'red');
            }

            const statusTexto = value.charAt(0).toUpperCase() + value.slice(1).toLowerCase().replace('_', ' ');
            let p = $('<p>').text(statusTexto).css({ 'margin': 0, 'fontWeight': '600' });
            conteudoStatus.append(statusBola, p);
            div.append(h3, conteudoStatus);

        } else {
            let p = $('<p>').text(value).css({ 'margin': 0, 'fontWeight': '600' });
            div.append(h3, p);
        }
        // ----- FIM DA MODIFICAÇÃO -----

        estatisticasDiv.append(div);
    });
    containerDetalhes.append(h2, estatisticasDiv);
    return containerDetalhes;
}

/**
 * Busca as estatísticas de visualizações (separadamente) e atualiza o card.
 * @param {string} eventoId - O ID do evento
 * @param {string} token - O token de autenticação
 */
async function carregarTotalVisualizacoes(eventoId, token) {
    try {
        const response = await fetch(`${API_URL}/eventos/meus-eventos/${eventoId}/estatisticas/visualizacoes`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            console.error('Não foi possível carregar o total de visualizações.');
            return;
        }
        const visualizacoesLista = await response.json();

        dadosViews = visualizacoesLista;

        const totalViews = visualizacoesLista.reduce((sum, dia) => {
            return sum + (dia.contagem || 0);
        }, 0);

        $('#visualizaesasuapagina p').text(totalViews);

    } catch (error) {
        console.error('Erro ao buscar estatísticas de visualizações:', error);
    }
}

// --------------------- Gráfico ---------------------
function formatarGrafico() {
    let graficoDiv = $('<div>').attr('id', 'grafico').addClass('mt-4');

    let cabecalhoGrafico = $('<div>').addClass('d-flex justify-content-between align-items-center mb-2');
    let h2 = $('<h2>').text('Estatísticas');

    let btnGroup = $('<div>').addClass('btn-group btn-group-sm').attr({
        'role': 'group',
        'aria-label': 'Alternar gráficos'
    });

    let btnTipo = $('<button>').attr({
        'type': 'button',
        'id': 'btn-grafico-tipo'
    }).addClass('btn btn-outline-primary active').text('Vendas por Tipo');

    let btnVendasDia = $('<button>').attr({
        'type': 'button',
        'id': 'btn-grafico-vendas-dia'
    }).addClass('btn btn-outline-primary').text('Vendas por Dia');

    let btnViewsDia = $('<button>').attr({
        'type': 'button',
        'id': 'btn-grafico-views-dia'
    }).addClass('btn btn-outline-primary').text('Views por Dia');

    btnGroup.append(btnTipo, btnVendasDia, btnViewsDia);
    cabecalhoGrafico.append(h2, btnGroup);
    // -----------------------

    let canvas = $('<canvas>').attr('id', 'graficoVendas');
    graficoDiv.append(cabecalhoGrafico, canvas);

    return graficoDiv;
}

// --------------------- Utilitários ---------------------
function formatarDataHora(dateTimeString) {
    // espera string ISO (ex: 2025-11-12T20:00:00)
    try {
        const dt = new Date(dateTimeString);
        if (isNaN(dt)) return dateTimeString;
        const options = { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' };
        return dt.toLocaleString('pt-BR', options);
    } catch (e) {
        return dateTimeString;
    }
}

function resumoEndereco(endereco) {
    if (!endereco) return '';
    // endereco pode ser um objeto Endereco (rua, bairro, cidade, uf, etc)
    const parts = [];
    if (endereco.logradouro) parts.push(endereco.logradouro);
    if (endereco.bairro) parts.push(endereco.bairro);
    if (endereco.cidade) parts.push(endereco.cidade);
    if (endereco.uf) parts.push(endereco.uf);
    return parts.join(', ');
}

function formatarMoedaBR(valor) {
    if (valor == null || isNaN(valor)) return 'R$ 0,00';
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// --------------------- Desenhar Gráfico ---------------------


/**
 * Helper para atualizar o botão ativo
 * @param {string} idBotaoAtivo 
 */
function setAtivoGraficoBtn(idBotaoAtivo) {
    // Remove 'active' de todos
    $('#btn-grafico-tipo').removeClass('active');
    $('#btn-grafico-vendas-dia').removeClass('active');
    $('#btn-grafico-views-dia').removeClass('active');
    // Adiciona 'active' ao botão clicado
    $(`#${idBotaoAtivo}`).addClass('active');
}

/**
 * Gráfico 1: Vendas por Tipo (Barras)
 * (Esta é a sua função 'desenharGraficoComIngressos' renomeada)
 * @param {Array} ingressos - A lista de ingressos do EventoSumarioDTO
 */
function desenharGraficoVendasPorTipo(ingressos) {
    setAtivoGraficoBtn('btn-grafico-tipo');

    let labels = [];
    let data = [];

    if (ingressos && ingressos.length > 0) {
        ingressos.forEach(ing => {
            labels.push(ing.nomeIngr || `Ingresso ${ing.idIngr ?? ''}`);
            data.push(Number(ing.quantVendida ?? 0));
        });
    } else {
        labels = ['Nenhum ingresso encontrado'];
        data = [0];
    }

    const ctx = $('#graficoVendas')[0].getContext('2d');
    if (chartInstance) chartInstance.destroy(); // Limpa o gráfico anterior

    chartInstance = new Chart(ctx, {
        type: 'bar', // Tipo barra
        data: {
            labels: labels,
            datasets: [{
                label: 'Ingressos Vendidos (por tipo)',
                data: data,
                backgroundColor: 'rgba(31, 64, 97, 0.2)',
                borderColor: '#1F4061',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: { y: { beginAtZero: true } }
        }
    });
}

/**
 * Gráfico 2: Vendas por Dia (Linha)
 */
function desenharGraficoVendasCronologico() {
    setAtivoGraficoBtn('btn-grafico-vendas-dia');

    const labels = dadosVendas.map(item => item.data); // Mapeia as datas
    const data = dadosVendas.map(item => item.totalVendido); // Mapeia as contagens

    const ctx = $('#graficoVendas')[0].getContext('2d');
    if (chartInstance) chartInstance.destroy();

    chartInstance = new Chart(ctx, {
        type: 'line', // Tipo linha
        data: {
            labels: labels,
            datasets: [{
                label: 'Total de Ingressos Vendidos (por dia)',
                data: data,
                backgroundColor: 'rgba(217, 83, 79, 0.2)', // Vermelho
                borderColor: '#d9534f',
                borderWidth: 2,
                fill: true,
                tension: 0.1
            }]
        },
        options: {
            responsive: true,
            scales: { y: { beginAtZero: true } }
        }
    });
}

/**
 * Gráfico 3: Views por Dia (Linha)
 */
function desenharGraficoVisualizacoes() {
    setAtivoGraficoBtn('btn-grafico-views-dia');

    const labels = dadosViews.map(item => item.data);
    const data = dadosViews.map(item => item.contagem);

    const ctx = $('#graficoVendas')[0].getContext('2d');
    if (chartInstance) chartInstance.destroy();

    chartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Visualizações (por dia)',
                data: data,
                backgroundColor: 'rgba(2, 117, 216, 0.2)',
                borderColor: '#0275d8',
                borderWidth: 2,
                fill: true,
                tension: 0.1
            }]
        },
        options: {
            responsive: true,
            scales: { y: { beginAtZero: true } }
        }
    });
}

/**
 * Busca os dados cronológicos de vendas (total por dia).
 * @param {string} eventoId 
 * @param {string} token 
 */
async function carregarDadosGraficoVendas(eventoId, token) {
    try {
        const response = await fetch(`${API_URL}/eventos/meus-eventos/${eventoId}/estatisticas/vendas`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });
        if (!response.ok) {
            console.error('Não foi possível carregar os dados do gráfico de vendas.');
            return;
        }
        // Salva a lista completa para o gráfico
        dadosVendas = await response.json();

    } catch (error) {
        console.error('Erro ao buscar dados do gráfico de vendas:', error);
    }
}

// --------------------- Carregar e Renderizar Página ---------------------
async function carregarPaginaSumarioExecutivo() {
    const urlParams = new URLSearchParams(window.location.search);
    const eventoId = urlParams.get('id');

    if (!eventoId) {
        alert('ID do evento não informado na URL (ex: ?id=123).');
        return;
    }

    const token = sessionStorage.getItem('auth-token');
    if (!token) {
        alert('Sessão expirada ou usuário não autenticado. Faça login.');
        return;
    }

    // mostra loading simples enquanto busca
    const main = $('#main-content').empty();
    const loading = $('<p>').text('Carregando sumário executivo...').attr('id', 'loading-sumario');
    main.append(loading);

    try {
        // 1. FAZ A REQUISIÇÃO PRINCIPAL (DADOS BÁSICOS + LISTA DE INGRESSOS)
        const response = await fetch(`${API_URL}/eventos/meus-eventos/${eventoId}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            const text = await response.text();
            throw new Error(text || `Erro ${response.status}`);
        }

        const evento = await response.json(); // EventoSumarioDTO

        // 2. CALCULA TOTAIS (lógica que já existia)
        let totalVendido = 0;
        if (evento.ingressos && Array.isArray(evento.ingressos)) {
            evento.ingressos.forEach(ing => {
                const quant = Number(ing.quantVendida ?? 0);
                const valor = Number(ing.valorIngr ?? 0);
                totalVendido += quant * valor;
            });
        }

        const totalAReceber = totalVendido; // (Sua lógica existente)

        const estatisticas = {
            visualizacoes: '—', // Deixa em branco ('—') na carga inicial
            totalVendido: totalVendido,
            totalVendidoFormatted: formatarMoedaBR(totalVendido),
            totalAReceber: totalAReceber,
            totalAReceberFormatted: formatarMoedaBR(totalAReceber)
        };

        // 3. RENDERIZA A PÁGINA (com "—" nas views)
        main.empty();
        main.append(formatarContainerTitulo(evento));
        main.append(formatarContainerDetalhes(evento, estatisticas));
        main.append(formatarGrafico()); // Renderiza os botões e o <canvas>

        // 4. DESENHA O GRÁFICO PADRÃO (Vendas por Tipo)
        desenharGraficoVendasPorTipo(evento.ingressos);

        // 5. ANEXA O MODAL E A LÓGICA DE EXCLUSÃO (lógica que já existia)
        $('body').append(formatarModalExcluirEvento());
        configurarExclusaoEvento(evento.idEvent);

        // 6. CONECTA OS BOTÕES DO GRÁFICO
        $('#btn-grafico-tipo').on('click', () => desenharGraficoVendasPorTipo(evento.ingressos));
        $('#btn-grafico-vendas-dia').on('click', desenharGraficoVendasCronologico);
        $('#btn-grafico-views-dia').on('click', desenharGraficoVisualizacoes);

        // 7. DISPARA AS BUSCAS DE DADOS EM SEGUNDO PLANO
        carregarTotalVisualizacoes(eventoId, token);
        carregarDadosGraficoVendas(eventoId, token);

    } catch (error) {
        console.error('Erro ao carregar sumário executivo:', error);
        $('#main-content').empty();
        const errMsg = $('<p>').addClass('text-danger').text('Não foi possível carregar os dados do evento. Verifique o console.');
        $('#main-content').append(errMsg);
        alert('Erro ao carregar sumário executivo. Abra o console para mais detalhes.');
    }
}

// --------------------- Exclusão do Evento ---------------------
function configurarExclusaoEvento(eventoId) {
    // quando o usuário clicar no botão "Excluir Evento" do modal
    $('#modalExcluirEvento .excluir').off('click').on('click', async function () {
        const token = sessionStorage.getItem('auth-token');
        if (!token) {
            alert('Sessão expirada. Faça login novamente.');
            return;
        }
        try {
            const resp = await fetch(`${API_URL}/eventos/meus-eventos/${eventoId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            if (resp.status === 204 || resp.ok) {
                alert('Evento excluído com sucesso.');
                // redireciona para a lista de eventos do usuário (ajuste a url se diferente)
                window.location.href = 'meusEventos.html';
            } else {
                const text = await resp.text();
                throw new Error(text || `Erro ${resp.status}`);
            }
        } catch (err) {
            console.error('Erro ao excluir evento:', err);
            alert('Não foi possível excluir o evento. Verifique o console para mais detalhes.');
        }
    });
}

// --------------------- Inicialização ---------------------
$(document).ready(function () {
    carregarPaginaSumarioExecutivo();

    const btnLogout = document.getElementById("btn-logout");

    if (btnLogout) {
        btnLogout.addEventListener("click", () => {
            // Remove o token de autenticação
            sessionStorage.removeItem('auth-token');

            // Redireciona para a tela inicial
            window.location.href = "../index.html";
        });
    }
});
