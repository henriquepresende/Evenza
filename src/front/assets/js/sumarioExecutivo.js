// sumarioExecutivo.js
const API_URL = 'http://localhost:8080';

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
    editarBtn.on('click', function() {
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

    // O DTO (EventoSumarioDTO) chama o campo 'statusEventoADM'.
    // ***** ESSA LINHA PRECISA ESTAR AQUI *****
    const statusEvento = evento?.statusEventoADM || 'Desconhecido';

    // Os dados para os cards
    let dadosEst = {
        'Status': statusEvento, // Usando a variável definida acima
        'Visualizações a sua página': estatisticas?.visualizacoes ?? '—',
        'Total Vendido': estatisticas?.totalVendidoFormatted ?? 'R$ 0,00',
        'Total a Receber': estatisticas?.totalAReceberFormatted ?? 'R$ 0,00'
    };

    $.each(dadosEst, function(key, value) {
        let idKey = key.toLowerCase().replace(/\s/g, '').replace('á', 'a').replace(/[^\w-]/g,'');
        let div = $('<div>').attr('id', idKey).addClass('estatistica-card p-3 bg-light rounded');
        let h3 = $('<h3>').text(key).css({'fontSize':'14px','margin':'0 0 6px 0'});

        // ----- INÍCIO DA MODIFICAÇÃO -----
        // Se o card for o de 'Status', aplicamos a lógica da "bola"
        if (key === 'Status') {
            
            // 1. O container para a bola e o texto
            let conteudoStatus = $('<div>').css({
                'display': 'flex', 
                'alignItems': 'center' // Alinha a bola e o texto verticalmente
            });

            // 2. A "bola" (span)
            let statusBola = $('<span>').css({
                'display': 'inline-block',
                'width': '12px',
                'height': '12px',
                'borderRadius': '50%',
                'marginRight': '8px', // Espaço entre a bola e o texto
                'flexShrink': '0'
            });

            // 3. Definir a cor (lógica de meusEventos.js)
            // O 'value' aqui é o statusEvento (ex: "ATIVO")
            if (value === 'ATIVO') {
                statusBola.css('backgroundColor', 'green');
            } else if (value === 'EM_ANDAMENTO') {
                statusBola.css('backgroundColor', 'yellow');
            } else {
                // REPROVADO, PENDENTE, FINALIZADO, etc.
                statusBola.css('backgroundColor', 'red'); 
            }
            
            // 4. Formatar o texto (ex: "ATIVO" -> "Ativo", "EM_ANDAMENTO" -> "Em andamento")
            const statusTexto = value.charAt(0).toUpperCase() + value.slice(1).toLowerCase().replace('_', ' ');

            // 5. O parágrafo (p) com o texto formatado
            let p = $('<p>').text(statusTexto).css({'margin':0,'fontWeight':'600'});
            
            // 6. Adiciona a bola e o texto ao container flex
            conteudoStatus.append(statusBola, p);
            
            // 7. Adiciona o H3 e o container (bola + texto) ao card
            div.append(h3, conteudoStatus);

        } else {
            // Lógica original para os outros cards
            let p = $('<p>').text(value).css({'margin':0,'fontWeight':'600'});
            div.append(h3, p);
        }
        // ----- FIM DA MODIFICAÇÃO -----
        
        estatisticasDiv.append(div);
    });
    containerDetalhes.append(h2, estatisticasDiv);
    return containerDetalhes;
}

// --------------------- Gráfico ---------------------
function formatarGrafico() {
    let graficoDiv = $('<div>').attr('id', 'grafico').addClass('mt-4');
    let h2 = $('<h2>').text('Vendas de Ingressos');
    let canvas = $('<canvas>').attr('id', 'graficoVendas');
    graficoDiv.append(h2, canvas);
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
let chartInstance = null;
function desenharGraficoComIngressos(ingressos) {
    // Se ingressos existirem, mostra vendas por tipo (quantVendida) ou por receita
    let labels = [];
    let data = [];

    if (ingressos && ingressos.length > 0) {
        ingressos.forEach(ing => {
            labels.push(ing.nomeIngr || `Ingresso ${ing.idIngr ?? ''}`);
            // usar quantVendida se disponível, senão 0
            data.push(Number(ing.quantVendida ?? 0));
        });
    } else {
        // fallback (dados antigos)
        labels = ['1/8', '2/8', '3/8', '4/8', '5/8', '6/8', '7/8'];
        data = [50, 45, 60, 30, 75, 55, 90];
    }

    const ctx = $('#graficoVendas')[0].getContext('2d');

    if (chartInstance) {
        chartInstance.destroy();
    }

    chartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Ingressos Vendidos (quantidade)',
                data: data,
                backgroundColor: 'rgba(31, 64, 97, 0.2)',
                borderColor: '#1F4061',
                borderWidth: 1,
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

    // mostra loading simples enquanto busca (pode melhorar estilo depois)
    const main = $('#main-content').empty();
    const loading = $('<p>').text('Carregando sumário executivo...').attr('id','loading-sumario');
    main.append(loading);

    try {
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

        // calcula estatísticas a partir dos ingressos (se existirem)
        let totalVendido = 0;
        if (evento.ingressos && Array.isArray(evento.ingressos)) {
            evento.ingressos.forEach(ing => {
                const quant = Number(ing.quantVendida ?? 0);
                const valor = Number(ing.valorIngr ?? 0);
                totalVendido += quant * valor;
            });
        }

        // total a receber: por enquanto vamos assumir igual ao totalVendido.
        // se tiver taxa/plataforma, ajuste aqui (ex: totalVendido * 0.8)
        const totalAReceber = totalVendido;

        const estatisticas = {
            visualizacoes: '—', // back não retorna visualizações nesse DTO; deixar em branco ou buscar outro endpoint se tiver
            totalVendido: totalVendido,
            totalVendidoFormatted: formatarMoedaBR(totalVendido),
            totalAReceber: totalAReceber,
            totalAReceberFormatted: formatarMoedaBR(totalAReceber)
        };

        // remove loading e renderiza com dados do backend
        main.empty();
        main.append(formatarContainerTitulo(evento));
        main.append(formatarContainerDetalhes(evento, estatisticas));
        main.append(formatarGrafico());

        // desenhar gráfico usando ingressos
        desenharGraficoComIngressos(evento.ingressos);

        // anexa modal e associa ação de exclusão
        $('body').append(formatarModalExcluirEvento());
        configurarExclusaoEvento(evento.idEvent);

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
    $('#modalExcluirEvento .excluir').off('click').on('click', async function() {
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
$(document).ready(function() {
    carregarPaginaSumarioExecutivo();
});
