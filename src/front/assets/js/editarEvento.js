// === 1. Configurações e Variáveis Globais ===
const API_URL_BASE = "http://localhost:8080";
let eventoId = null;
let map;
let marker;
let quill;
let ingressosArray = [];
let bannerEventBase64 = null;
let estadoSelecionado = null;
let lat; // Latitude (será atualizada pelo Google Geocoder)
let lng; // Longitude (será atualizada pelo Google Geocoder)

// === 2. Funções Utilitárias (Máscaras, Mapa, etc.) ===
function configurarTodasAsMascaras() {
    VMasker($('.time-input')).maskPattern('99:99');
    VMasker($('.cep-input')).maskPattern('99999-999');
    VMasker($('.money-input')).maskMoney({
        unit: 'R$',
        decimal: ',',
        delimeter: '.'
    });
}

async function initMap(posicaoInicial = { lat: -19.933584, lng: -43.950435 }) {
    try {
        const { Map } = await google.maps.importLibrary("maps");
        const { AdvancedMarkerElement, PinElement } = await google.maps.importLibrary("marker");

        map = new google.maps.Map(document.getElementById('maps'), {
            zoom: 15,
            center: posicaoInicial,
            mapId: "DEMO_MAP_ID",
            disableDefaultUI: false
        });

        const pin = new PinElement({
            background: '#FF0000',
            borderColor: '#FFFFFF',
            glyphColor: '#FFFFFF',
            scale: 1.2
        });

        marker = new AdvancedMarkerElement({
            map: map,
            position: posicaoInicial,
            content: pin.element,
            title: 'Local do Evento'
        });

    } catch (error) {
        console.error('Erro ao inicializar mapa:', error);
    }
}

async function buscarCoordenadasPorEndereco() {
    const { Geocoder } = await google.maps.importLibrary("geocoding");
    const geocoder = new Geocoder();

    const endereco = $('#local-endereco').val();
    const numero = $('#local-numero').val();
    const bairro = $('#local-bairro').val();
    const cidade = $('#local-cidade').val();
    const estado = $('#local-uf-button').text();
    const cep = $('#local-cep').val();

    if (!endereco || !numero || !cidade || !estado) {
        console.log("Dados de endereço insuficientes para buscar coordenadas.");
        return;
    }

    const addressString = `${endereco}, ${numero}, ${bairro}, ${cidade}, ${estado}, ${cep}`;
    console.log("Buscando coordenadas para:", addressString);

    try {
        const { results } = await geocoder.geocode({ address: addressString });

        if (results && results.length > 0) {
            const location = results[0].geometry.location;
            // ATUALIZA AS VARIÁVEIS GLOBAIS
            lat = location.lat();
            lng = location.lng();
            console.log(`Coordenadas (Google) encontradas: Lat: ${lat}, Lng: ${lng}`);

            const newPosition = { lat: lat, lng: lng };
            if (map && marker) {
                map.setCenter(newPosition);
                map.setZoom(17);
                marker.position = newPosition;
            }
        } else {
            console.warn("Nenhum resultado encontrado para o endereço:", addressString);
        }
    } catch (e) {
        console.error("Erro no Geocoding: ", e);
    }
}

function formatarNomeGenero(generoEnum) {
    if (!generoEnum) return '';
    let palavras = generoEnum.toLowerCase().split('_');
    return palavras.map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
}

// === 3. Funções de Upload de Imagem ===
function removerMiniatura() {
    const uploadArea = $(this).closest('.upload-area');
    uploadArea.find('img').remove();
    bannerEventBase64 = null;

    let inputUpload = $('<input>').attr({
        type: 'file', id: 'fileInput',
        multiple: true, accept: 'image/*'
    });
    let labelUpload = $('<label>').addClass('upload-label').attr('for', 'fileInput').html('<div class="upload-icon"><i class="fa-solid fa-cloud-arrow-up"></i></div><p>Clique ou arraste a imagem aqui</p>');

    uploadArea.append(inputUpload, labelUpload)
    configurarUpdateImagem(uploadArea, inputUpload)
    $('.close-btn').hide();
}

function restauraUpload(uploadArea) {
    let inputUpload = $('<input>').attr({
        type: 'file', id: 'fileInput',
        multiple: true, accept: 'image/*'
    });
    let labelUpload = $('<label>').addClass('upload-label').attr('for', 'fileInput')
        .html(`<div class="upload-icon"><i class="fa-solid fa-cloud-arrow-up"></i></div>
        <p>Clique ou arraste a imagem aqui</p>
        <p class="text-danger mt-2">Arquivo inválido! Selecione apenas imagens.</p>`);

    uploadArea.append(inputUpload, labelUpload)
    configurarUpdateImagem(uploadArea, inputUpload)
}

function mostrarBanner(base64StringComPrefixo) {
    const uploadArea = $('.upload-area');
    uploadArea.empty();
    uploadArea.css({ 'background-color': 'transparent' });

    const img = $('<img>').attr('src', base64StringComPrefixo).css({
        'width': '100%', 'height': '100%', 'object-fit': 'contain',
        'display': 'block', 'border-radius': '8px'
    });
    const closeBtn = $('<span>')
        .addClass('close-btn')
        .html('<i class="fa-solid fa-xmark"></i>')
        .on('click', removerMiniatura)
        .show();
    uploadArea.append(img, closeBtn);
}


function manipularArquivos(files) {
    const uploadArea = $('.upload-area');
    uploadArea.empty();
    uploadArea.css({ 'background-color': 'transparent' });
    bannerEventBase64 = null;

    for (const file of files) {
        if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = function (e) {
                const base64StringComPrefixo = e.target.result;
                bannerEventBase64 = base64StringComPrefixo;
                mostrarBanner(base64StringComPrefixo);
            };
            reader.readAsDataURL(file);
        } else {
            restauraUpload(uploadArea);
        }
    }
}

function configurarUpdateImagem(rowUpload, inputUpload) {
    rowUpload.on('dragover', function (e) { e.preventDefault(); rowUpload.addClass('highlight'); });
    rowUpload.on('dragleave', function (e) { e.preventDefault(); rowUpload.removeClass('highlight'); });
    rowUpload.on('drop', function (e) {
        e.preventDefault();
        rowUpload.removeClass('highlight');
        const files = e.originalEvent.dataTransfer.files;
        manipularArquivos(files);
    });
    inputUpload.on('change', function (e) {
        const files = e.target.files;
        manipularArquivos(files);
    });
}

// === 4. Funções de Criação e Edição dos Ingressos ===

/**
 * MODIFICADO: Adiciona o card do ingresso na tela (APENAS ícone de editar Bootstrap)
 */
function adicionarCardIngressoNaTela(ingresso) {
    const sectionIngressos = $('.ingressos-evento');
    const cardIngresso = $('<div>').addClass('card mb-3 col-7');
    cardIngresso.data('ingresso-id', ingresso.idIngr || ingresso.tempId);

    const cardBody = $('<div>').addClass('card-body row justify-content-between align-items-center'); // Alinhado ao centro para melhor visual

    const cardContent = $('<div>').addClass('d-flex flex-row col-10 justify-content-between');

    const titulo = $('<h5>').addClass('card-title mb-0').text(ingresso.nomeIngr); // mb-0 para alinhar
    const quantidade = $('<h5>').addClass('card-text mb-0').text(`Quantidade: ${ingresso.quantDisponivel}`);

    const valorFormatado = VMasker.toMoney(ingresso.valorIngr * 100, {
        unit: 'R$', decimal: ',', delimeter: '.'
    });
    const valor = $('<h5>').addClass('card-text mb-0').text(`Valor: ${valorFormatado}`);

    cardContent.append(titulo, quantidade, valor);

    // --- Início da MODIFICAÇÃO (APENAS o Botão de Editar) ---
    const buttonContainer = $('<div>').addClass('col-2 d-flex justify-content-end align-items-center');

    // Ícone de Editar: AGORA É BI-PENCIL-SQUARE do Bootstrap
    const editButton = $('<button>')
        .addClass('btn btn-link btn-sm p-0 me-3') // 'me-3' para mais espaço entre os botões
        .html('<i class="bi bi-pencil-square fs-5"></i>') // Ícone do Bootstrap Icons, tamanho fs-5
        .css('text-decoration', 'none')
        .attr('type', 'button')
        .attr('aria-label', 'Editar');

    editButton.on('click', function () {
        const idParaEditar = $(this).closest('.card').data('ingresso-id');
        abrirModalParaEditar(idParaEditar);
    });
    // --- Fim da MODIFICAÇÃO (APENAS o Botão de Editar) ---

    // Botão de Deletar: PERMANECE COMO O BTN-CLOSE ORIGINAL DO BOOTSTRAP
    const deleteButton = $('<button>').addClass('btn-close').attr('type', 'button').attr('aria-label', 'Close');

    deleteButton.on('click', function () {
        const idParaDeletar = $(this).closest('.card').data('ingresso-id');

        ingressosArray = ingressosArray.filter(ing =>
            (ing.idIngr !== idParaDeletar) && (ing.tempId !== idParaDeletar)
        );

        $(this).closest('.card').remove();
        console.log("Ingressos restantes:", ingressosArray);
    });

    buttonContainer.append(editButton, deleteButton);
    cardBody.append(cardContent, buttonContainer);
    cardIngresso.append(cardBody);

    const botaoAdicionar = sectionIngressos.find('button.btn-primary').parent().parent();
    botaoAdicionar.before(cardIngresso);
}


/**
 * NOVO: Prepara o modal para criar um novo ingresso.
 * Limpa o formulário e ajusta o botão "Salvar".
 */
function configurarModalParaCriar() {
    // 1. Limpar o formulário
    $('#formIngresso')[0].reset();
    $('#valorTotalIngresso').val('R$ 0,00');

    // 2. Mudar Título e Botão
    $('#modalIngressoLabel').text('Criar Ingresso');
    const $saveBtn = $('#btnSalvarIngressoModal');
    $saveBtn.text('Criar Ingresso');

    // 3. Limpar qualquer ID de edição anterior
    $('#modalIngresso').removeData('editing-id');
}

/**
 * NOVO: Abre o modal para editar um ingresso existente.
 * Preenche o formulário com os dados do ingresso.
 */
function abrirModalParaEditar(id) {
    // 1. Encontrar o ingresso no array
    const ingresso = ingressosArray.find(ing => ing.idIngr == id || ing.tempId == id);
    if (!ingresso) {
        console.error("Ingresso não encontrado para edição:", id);
        return;
    }

    // 2. Mudar Título e Botão
    $('#modalIngressoLabel').text('Editar Ingresso');
    const $saveBtn = $('#btnSalvarIngressoModal');
    $saveBtn.text('Salvar Alterações');

    // 3. Armazenar o ID que estamos editando
    $('#modalIngresso').data('editing-id', id);

    // 4. Preencher o formulário
    $('#NomeIngresso').val(ingresso.nomeIngr);
    $('#quantidadeIngresso').val(ingresso.quantDisponivel);

    const valorFormatado = VMasker.toMoney(ingresso.valorIngr * 100, {
        unit: 'R$', decimal: ',', delimeter: '.'
    });
    // Dispara o 'change' para atualizar o campo "Total do Ingresso"
    $('#valorIngresso').val(valorFormatado).trigger('change');

    if (ingresso.inicioIngresso) {
        const [data, hora] = ingresso.inicioIngresso.split('T');
        $('#formIngresso input[placeholder="Data Inicio"]').val(data);
        $('#formIngresso input[placeholder="Horário Inicio"]').val(hora ? hora.substring(0, 5) : '');
    }
    if (ingresso.fimIngresso) {
        const [data, hora] = ingresso.fimIngresso.split('T');
        $('#formIngresso input[placeholder="Data Fim"]').val(data);
        $('#formIngresso input[placeholder="Horário Fim"]').val(hora ? hora.substring(0, 5) : '');
    }

    // 5. Abrir o modal (Bootstrap)
    const modal = new bootstrap.Modal(document.getElementById('modalIngresso'));
    modal.show();
}

/**
 * NOVO: Atualiza o card na tela após a edição.
 */
function atualizarCardIngressoNaTela(id, ingressoData) {
    // Encontra o card pelo data attribute
    const $card = $(`.card[data-ingresso-id="${id}"]`);
    if ($card.length) {
        $card.find('.card-title').text(ingressoData.nomeIngr);

        const $textElements = $card.find('.card-text');
        $($textElements[0]).text(`Quantidade: ${ingressoData.quantDisponivel}`);

        const valorFormatado = VMasker.toMoney(ingressoData.valorIngr * 100, {
            unit: 'R$', decimal: ',', delimeter: '.'
        });
        $($textElements[1]).text(`Valor: ${valorFormatado}`);

        console.log("Card na tela atualizado.");
    }
}

/**
 * CORRIGIDO: Handler principal para salvar (cria ou edita)
 */
function handleSalvarIngresso() {
    const id = $('#modalIngresso').data('editing-id');

    // 1. Coletar dados do formulário
    const tituloIngresso = $('#NomeIngresso').val().trim();
    const quantidadeIngresso = $('#quantidadeIngresso').val().trim();
    const valorIngresso = $('#valorIngresso').val().trim();
    const dataInicioVenda = $('#formIngresso input[placeholder="Data Inicio"]').val();
    const horarioInicioVenda = $('#formIngresso input[placeholder="Horário Inicio"]').val();
    const dataFimVenda = $('#formIngresso input[placeholder="Data Fim"]').val();
    const horarioFimVenda = $('#formIngresso input[placeholder="Horário Fim"]').val();

    // Validações
    if (!tituloIngresso || !quantidadeIngresso || !valorIngresso ||
        !dataInicioVenda || !horarioInicioVenda || !dataFimVenda || !horarioFimVenda) {
        alert('Por favor, preencha todos os campos do ingresso.');
        return;
    }

    const valorNumerico = parseFloat(valorIngresso.replace('R$', '').replace(/\./g, '').replace(',', '.'));

    if (isNaN(valorNumerico)) {
        alert('Por favor, insira um valor válido para o ingresso.');
        return;
    }

    const inicioIngresso = `${dataInicioVenda}T${horarioInicioVenda}:00`;
    const fimIngresso = `${dataFimVenda}T${horarioFimVenda}:00`;

    if (id) {
        // === MODO EDIÇÃO ===
        const index = ingressosArray.findIndex(ing =>
            ing.idIngr == id || ing.tempId == id
        );

        if (index > -1) {
            // Atualiza o objeto no array
            ingressosArray[index] = {
                ...ingressosArray[index],
                nomeIngr: tituloIngresso,
                quantDisponivel: parseInt(quantidadeIngresso),
                valorIngr: valorNumerico,
                inicioIngresso: inicioIngresso,
                fimIngresso: fimIngresso
            };

            // Atualiza o card na tela
            atualizarCardIngressoNaTela(id, ingressosArray[index]);
            console.log("Ingresso editado:", ingressosArray[index]);
        }
    } else {
        // === MODO CRIAÇÃO ===
        const ingressoDTO = {
            tempId: Date.now(),
            idIngr: null,
            nomeIngr: tituloIngresso,
            quantDisponivel: parseInt(quantidadeIngresso),
            valorIngr: valorNumerico,
            inicioIngresso: inicioIngresso,
            fimIngresso: fimIngresso
        };

        ingressosArray.push(ingressoDTO);
        adicionarCardIngressoNaTela(ingressoDTO);
        console.log("Novo ingresso criado:", ingressoDTO);
    }

    // Fechar modal e limpar
    const modal = bootstrap.Modal.getInstance(document.getElementById('modalIngresso'));
    modal.hide();
    limparModalIngresso();
}

/**
 * NOVO: Função para limpar o modal
 */
function limparModalIngresso() {
    $('#formIngresso')[0].reset();
    $('#valorTotalIngresso').val('R$ 0,00');
    $('#modalIngresso').removeData('editing-id');
    $('#modalIngressoLabel').text('Criar Ingresso');
    $('#btnSalvarIngressoModal').text('Criar Ingresso');
}

// === 5. Funções de Construção da Página (HTML Dinâmico) ===
function formatarSecaoLocalEvento() {
    let section = $('<div>').addClass('local-evento');
    let titulo = $('<h2>').text('1. Local do Evento');
    let container = $('<div>').attr('id', 'container-evento');
    let containerInputs = $('<div>').attr('id', 'container-inputs')
    let mapa = $('<div>').attr('id', 'maps');
    let inputs = [
        { placeholder: 'Nome do Local', className: '', id: 'local-nome' },
        { placeholder: 'CEP', className: 'cep-input', id: 'local-cep' },
        { placeholder: 'Endereço', className: '', id: 'local-endereco' },
        { placeholder: 'Número', className: '', id: 'local-numero' },
        { placeholder: 'Complemento', className: '', id: 'local-complemento' },
        { placeholder: 'Bairro', className: '', id: 'local-bairro' },
        { placeholder: 'Cidade', className: '', id: 'local-cidade' }
    ];
    const estadosBrasil = [
        "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO",
        "MA", "MT", "MS", "MG", "PA", "PB", "PR", "PE", "PI",
        "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO"
    ];
    inputs.forEach(inputData => {
        let row = $('<div>').addClass('row mb-3 justify-content-start');
        let col = $('<div>').addClass('col-6');
        let input = $('<input>').attr({
            type: 'text', class: 'form-control',
            placeholder: inputData.placeholder, 'aria-label': inputData.placeholder,
            id: inputData.id
        });
        if (inputData.className) { input.addClass(inputData.className); }
        col.append(input); row.append(col); containerInputs.append(row);
    });
    let rowEstado = $('<div>').addClass('row mb-3 justify-content-start mb-3');
    let colEstado = $('<div>').addClass('col-3 btn-group dropend');
    let dropdownBtn = $('<button>').addClass('btn btn-light text-start dropdown-toggle w-100')
        .attr('type', 'button').attr('data-bs-toggle', 'dropdown')
        .attr('aria-expanded', 'false').attr('id', 'local-uf-button').text('Estado');
    let dropdownMenu = $('<ul>').addClass('dropdown-menu');
    estadosBrasil.forEach(estado => {
        dropdownMenu.append($('<li>').append(
            $('<button>').addClass('dropdown-item').attr('type', 'button').text(estado).on('click', function () {
                dropdownBtn.text(estado);
                estadoSelecionado = estado;
                buscarCoordenadasPorEndereco();
            })
        ))
    })
    colEstado.append(dropdownBtn, dropdownMenu);
    rowEstado.append(colEstado);
    container.append(containerInputs, mapa);
    section.append(titulo, container, rowEstado);
    return section;
}

function formatarSecaoInfoInicial() {
    let section = $('<div>').addClass('info-inicial');
    let titulo = $('<h2>').text('2. Informações Iniciais');
    let rowNomeEvento = $('<div>').addClass('row g-3 justify-content-start');
    let colNomeEvento = $('<div>').addClass('col-4 mb-3');
    let inputNomeEvento = $('<input>').attr({
        type: 'text', class: 'form-control',
        placeholder: 'Nome do Evento', 'aria-label': 'First name',
        id: 'nome-evento'
    });
    colNomeEvento.append(inputNomeEvento);
    rowNomeEvento.append(colNomeEvento);
    let rowUpload = $('<div>').addClass('row g-3 justify-content-start');
    let colUpload = $('<div>').addClass('col-4');
    let uploadAreaContainer = $('<div>').addClass('upload-area');
    let inputUpload = $('<input>').attr({
        type: 'file', id: 'fileInput',
        multiple: true, accept: 'image/*'
    });
    let labelUpload = $('<label>').addClass('upload-label').attr('for', 'fileInput').html('<div class="upload-icon"><i class="fa-solid fa-cloud-arrow-up"></i></div><p>Clique ou arraste a imagem aqui</p>');
    uploadAreaContainer.append(inputUpload, labelUpload);
    colUpload.append(uploadAreaContainer);
    rowUpload.append(colUpload);
    configurarUpdateImagem(rowUpload, inputUpload);
    let rowGenero = $('<div>').addClass('row g-6 justify-content-start mb-3');
    let colGenero = $('<div>').addClass('col-4 btn-group dropend');
    let dropdownBtnGenero = $('<button>').addClass('btn btn-light text-start dropdown-toggle w-100').attr('type', 'button').attr('data-bs-toggle', 'dropdown').attr('aria-expanded', 'false').text('Gênero').attr('id', 'dropdown-genero');
    let dropdownMenuGenero = $('<ul>').addClass('dropdown-menu');

    $.get(`${API_URL_BASE}/utils/generos`)
        .done(function (generos) {
            dropdownMenuGenero.empty();
            generos.forEach(genero => {
                let item = $('<li>').append(
                    $('<button>').addClass('dropdown-item').attr('type', 'button')
                        .text(formatarNomeGenero(genero))
                        .on('click', function () {
                            dropdownBtnGenero.text(formatarNomeGenero(genero));
                            dropdownBtnGenero.data('valor-real', genero);
                        })
                );
                dropdownMenuGenero.append(item);
            });
            dropdownBtnGenero.prop('disabled', false);
        })
        .fail(function () {
            console.error("Falha ao carregar gêneros.");
            dropdownBtnGenero.text('Erro ao carregar').addClass('btn-danger');
        });
    colGenero.append(dropdownBtnGenero, dropdownMenuGenero);
    rowGenero.append(colGenero);
    section.append(titulo, rowNomeEvento, rowUpload, rowGenero);
    return section;
}

function configurarCampoTextoLivre() {
    const toolbarOptions = [
        ['bold', 'italic', 'underline'],
        [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
        [{ 'color': [] }, { 'background': [] }],
        [{ 'font': [] }], [{ 'align': [] }],
        [{ 'list': 'ordered' }, { 'list': 'bullet' }, { 'list': 'check' }],
        [{ 'indent': '-1' }, { 'indent': '+1' }],
        ['clean']
    ];
    quill = new Quill('#editor', {
        modules: { toolbar: toolbarOptions },
        placeholder: 'Descreva seu Evento...',
        theme: 'snow'
    });
}

function formatarSecaoDescricaoEvento() {
    let section = $('<div>').addClass('descricao-evento');
    let titulo = $('<h2>').text('3. Descrição do Evento');
    let row = $('<div>').addClass('row g-3 justify-content-start');
    let form = $('<form>');
    let formGroup = $('<div>').addClass('form-group');
    let editor = $('<div>').attr('id', 'editor');
    formGroup.append(editor);
    form.append(formGroup);
    row.append(form);
    section.append(titulo, row);
    return section;
}

function formatarSecaoDataEvento() {
    let section = $('<div>').addClass('data-evento');
    let titulo = $('<h2>').text('4. Data do Evento');
    let row = $('<div>').addClass('row g-4 justify-content-start');
    let inputs = [
        { placeholder: 'Data Inicio', type: 'date', id: 'data-inicio' },
        { placeholder: 'Horário Inicio', type: 'text', class: 'col-2 mb-3 data-inicio ', isTimeInput: true, id: 'horario-inicio' },
        { placeholder: 'Data Fim', type: 'date', id: 'data-fim' },
        { placeholder: 'Horário Fim', type: 'text', isTimeInput: true, id: 'horario-fim' }
    ];
    inputs.forEach(inputData => {
        let col = $('<div>').addClass('col-2 mb-3');
        if (inputData.class) { col.addClass(inputData.class); }
        let input = $('<input>').attr({
            type: 'text', class: 'form-control',
            placeholder: inputData.placeholder, id: inputData.id
        });
        if (inputData.type === 'date') { input.attr('onfocus', "(this.type='date')"); }
        if (inputData.isTimeInput) { input.addClass('time-input'); }
        col.append(input);
        row.append(col);
    });
    section.append(titulo, row);
    return section;
}

/**
 * MODIFICADO: Adiciona ID ao botão de salvar e remove o click handler
 */
function formatarModalIngresso() {
    const modal = $('<div>').addClass('modal fade').attr({
        'id': 'modalIngresso', 'tabindex': '-1',
        'aria-labelledby': 'modalIngressoLabel', 'aria-hidden': 'true'
    });
    const modalDialog = $('<div>').addClass('modal-dialog modal-xl modal-dialog-centered');
    const modalContent = $('<div>').addClass('modal-content');
    const modalHeader = $('<div>').addClass('modal-header');
    const modalBody = $('<div>').addClass('modal-body');
    const modalFooter = $('<div>').addClass('modal-footer');
    const modalTitle = $('<h3>').addClass('modal-title').attr('id', 'modalIngressoLabel').text('Criar ingresso');
    const closeBtnHeader = $('<button>').addClass('btn-close').attr({
        'type': 'button', 'data-bs-dismiss': 'modal', 'aria-label': 'Close'
    });
    const form = $('<form>').attr('id', 'formIngresso');
    const rowInputsPrincipais = $('<div>').addClass('row gx-2 mb-5');
    const formGroupNome = $('<div>').addClass('mb-3 col-5');
    const labelNome = $('<label>').addClass('form-label').attr('for', 'NomeIngresso').text('Título do ingresso');
    const inputNome = $('<input>').addClass('form-control').attr({
        'type': 'text', 'id': 'NomeIngresso', 'placeholder': 'Ingresso único, Meia-Entrada, VIP, etc.'
    });
    formGroupNome.append(labelNome, inputNome);
    const formGroupQuantidade = $('<div>').addClass('mb-3 col-3');
    const labelQuantidade = $('<label>').addClass('form-label').attr('for', 'quantidadeIngresso').text('Quantidade Ingressos');
    const inputQuantidade = $('<input>').addClass('form-control').attr({
        'type': 'text', 'id': 'quantidadeIngresso', 'placeholder': 'Ex: 100'
    });
    formGroupQuantidade.append(labelQuantidade, inputQuantidade);
    const formGroupValor = $('<div>').addClass('mb-3 col-2');
    const labelValor = $('<label>').addClass('form-label').attr('for', 'valorIngresso').text('Valor do Ingresso');
    const inputValor = $('<input>').addClass('form-control money-input').attr({
        'type': 'text', 'id': 'valorIngresso', 'placeholder': 'R$'
    });
    formGroupValor.append(labelValor, inputValor);
    const divValorTotalIngresso = $('<div>').addClass('mb-3 col-2 d-flex flex-column justify-content-end');
    const labelValorTotal = $('<label>').addClass('form-label').text('Total do Ingresso');
    const valorTotalIngresso = $('<input>').addClass('form-control').attr({
        'id': 'valorTotalIngresso', 'type': 'text', 'readonly': true, 'placeholder': 'R$ 0,00'
    });
    divValorTotalIngresso.append(labelValorTotal, valorTotalIngresso);
    rowInputsPrincipais.append(formGroupNome, formGroupQuantidade, formGroupValor, divValorTotalIngresso);
    const rowPeriodoVenda = $('<div>').addClass('row g-4 justify-content-start');
    const tituloDuracaoIngressos = $('<h5>').attr('id', 'titulo-segunda-secao-modal').text('Período de Venda do Ingresso: ');
    const inputsPeriodo = [
        { placeholder: 'Data Inicio', type: 'date' },
        { placeholder: 'Horário Inicio', type: 'text', class: 'col-2 mb-3 data-inicio ', isTimeInput: true },
        { placeholder: 'Data Fim', type: 'date' },
        { placeholder: 'Horário Fim', type: 'text', isTimeInput: true }
    ];
    inputsPeriodo.forEach(inputData => {
        let col = $('<div>').addClass('col-2 mb-3');
        if (inputData.class) { col.addClass(inputData.class); }
        let input = $('<input>').attr({
            type: 'text', class: 'form-control',
            placeholder: inputData.placeholder
        });
        if (inputData.type === 'date') { input.attr('onfocus', "(this.type='date')"); }
        if (inputData.isTimeInput) { input.addClass('time-input'); }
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

    // --- Mudança aqui ---
    const saveBtnFooter = $('<button>')
        .addClass('btn btn-primary')
        .attr('id', 'btnSalvarIngressoModal') // ID Novo
        .attr('type', 'button')
        .text('Criar ingresso');
    // --- Fim da Mudança ---

    modalHeader.append(modalTitle, closeBtnHeader);
    modalFooter.append(closeBtnFooter, saveBtnFooter);
    modalContent.append(modalHeader, modalBody, modalFooter);
    modalDialog.append(modalContent);
    modal.append(modalDialog);
    return modal;
}

/**
 * MODIFICADO: Adiciona click handler para preparar o modal para criação
 */
function formatarSecaoIngressos() {
    let section = $('<div>').addClass('ingressos-evento');
    let titulo = $('<h2>').text('5. Ingressos');
    let row = $('<div>').addClass('row g-3 justify-content-start');
    let col = $('<div>').addClass('d-grid gap-2 col-2');
    let button = $('<button>')
        .addClass('btn btn-primary')
        .attr({
            'type': 'button', 'data-bs-toggle': 'modal',
            'data-bs-target': '#modalIngresso'
        })
        .html('<i class="fa-solid fa-plus"></i> Adicionar Ingresso');

    // --- Mudança aqui ---
    button.on('click', configurarModalParaCriar);
    // --- Fim da Mudança ---

    col.append(button);
    row.append(col);
    section.append(titulo, row);
    return section;
}

function formatarBotaoSalvar() {
    let divBotao = $('<section>').addClass('d-grid gap-2 col-2 mx-auto');
    let botaoSalvar = $('<button>').attr({
        type: 'button',
        class: 'btn btn-primary btn-lg',
        id: 'botao-salvar'
    }).text('Salvar Alterações');

    botaoSalvar.click(atualizarEvento);
    return divBotao.append(botaoSalvar)
}

// === 6. Função de Preenchimento de Formulário ===
function preencherFormulario(evento) {
    const { endereco, nomeLocalEvent } = evento;
    if (endereco) {
        $('#local-nome').val(nomeLocalEvent);
        $('#local-cep').val(endereco.cep);
        $('#local-endereco').val(endereco.rua);
        $('#local-numero').val(endereco.numero);
        $('#local-complemento').val(endereco.complemento);
        $('#local-bairro').val(endereco.bairro);
        $('#local-cidade').val(endereco.cidade);

        if (endereco.uf) {
            $('#local-uf-button').text(endereco.uf);
            estadoSelecionado = endereco.uf;
        }

        if (endereco.latitude && endereco.longitude) {
            // Salva a lat/lng originais no 'data' do mapa
            $('#maps').data('latitude', parseFloat(endereco.latitude));
            $('#maps').data('longitude', parseFloat(endereco.longitude));
        }
    }

    $('#nome-evento').val(evento.nomeEvent);

    if (evento.generoEvento) {
        const generoFormatado = formatarNomeGenero(evento.generoEvento);
        $('#dropdown-genero').text(generoFormatado);
        $('#dropdown-genero').data('valor-real', evento.generoEvento);
    }

    if (evento.bannerEvent && evento.bannerEvent.length > 100) {
        let imageUrl = evento.bannerEvent;
        bannerEventBase64 = imageUrl;
        mostrarBanner(imageUrl);
    }

    if (evento.descricaoEvent) {
        quill.root.innerHTML = evento.descricaoEvent;
    }

    if (evento.inicioEvento) {
        const [dataInicio, horaInicio] = evento.inicioEvento.split('T');
        $('#data-inicio').val(dataInicio);
        $('#horario-inicio').val(horaInicio.substring(0, 5));
    }
    if (evento.fimEvento) {
        const [dataFim, horaFim] = evento.fimEvento.split('T');
        $('#data-fim').val(dataFim);
        $('#horario-fim').val(horaFim.substring(0, 5));
    }

    if (evento.ingressos && evento.ingressos.length > 0) {
        ingressosArray = [];
        evento.ingressos.forEach(ing => {
            const ingressoDTO = {
                idIngr: ing.idIngr,
                nomeIngr: ing.nomeIngr,
                quantDisponivel: ing.quantDisponivel,
                valorIngr: ing.valorIngr,
                inicioIngresso: ing.inicioIngresso,
                fimIngresso: ing.fimIngresso
            };
            ingressosArray.push(ingressoDTO);
            adicionarCardIngressoNaTela(ingressoDTO);
        });
    }
}


// === 7. Função de Envio (Atualizar Evento) ===
function atualizarEvento() {
    const botaoSalvar = $('#botao-salvar');
    botaoSalvar.prop('disabled', true).text('Salvando...');

    const nomeLocalEvent = $('#local-nome').val();
    const cepEvent = $('#local-cep').val().replace(/\D/g, '')
    const ruaEvent = $('#local-endereco').val()
    const numeroEvent = $('#local-numero').val()
    const complementoEvent = $('#local-complemento').val()
    const bairroEvent = $('#local-bairro').val()
    const cidadeEvent = $('#local-cidade').val()

    // Lógica corrigida para lat/lng
    let latFinal = lat; // Tenta pegar a global (que o Google Geocoder atualizou)
    let lngFinal = lng;

    // Se a global estiver vazia (usuário não mexeu no endereço),
    // pega a original que salvamos no 'data' do mapa ao carregar
    if (!latFinal) {
        latFinal = $('#maps').data('latitude');
        lngFinal = $('#maps').data('longitude');
    }

    const endereco = {
        cep: cepEvent, rua: ruaEvent, numero: numeroEvent,
        bairro: bairroEvent, complemento: complementoEvent,
        cidade: cidadeEvent, uf: estadoSelecionado,
        latitude: latFinal, // Usa a latFinal (corrigida)
        longitude: lngFinal // Usa a lngFinal (corrigida)
    }

    const nomeEvent = $('#nome-evento').val();
    const generoEvento = $('#dropdown-genero').data('valor-real');
    const descricaoEvent = $('#editor .ql-editor').html();
    const dataInicioVal = $('#data-inicio').val();
    const horarioInicioVal = $('#horario-inicio').val();
    const dataFimVal = $('#data-fim').val();
    const horarioFimVal = $('#horario-fim').val();

    const inicioEvento = (dataInicioVal && horarioInicioVal) ? `${dataInicioVal}T${horarioInicioVal}` : null;
    const fimEvento = (dataFimVal && horarioFimVal) ? `${dataFimVal}T${horarioFimVal}` : null;

    let ingressosParaEnviar = JSON.parse(JSON.stringify(ingressosArray));
    ingressosParaEnviar.forEach(ing => delete ing.tempId);

    const eventoAtualizarDTO = {
        endereco: endereco,
        nomeEvent: nomeEvent,
        nomeLocalEvent: nomeLocalEvent,
        bannerEvent: bannerEventBase64, // Agora envia o Data URI completo
        generoEvento: generoEvento,
        descricaoEvent: descricaoEvent,
        inicioEvento: inicioEvento,
        fimEvento: fimEvento,
        ingressos: ingressosParaEnviar
    }

    console.log("DADOS QUE ESTÃO SENDO ENVIADOS (PUT):", eventoAtualizarDTO);

    const token = sessionStorage.getItem('auth-token');
    if (!token) {
        alert("Sua sessão expirou. Por favor, faça login novamente.");
        botaoSalvar.prop('disabled', false).text('Salvar Alterações');
        return;
    }

    $.ajax({
        url: `${API_URL_BASE}/eventos/meus-eventos/${eventoId}/editar`,
        type: 'PUT',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        data: JSON.stringify(eventoAtualizarDTO),
        dataType: 'text',
    })
        .done(function (response) {
            console.log("Evento atualizado:", response);
            alert("Evento atualizado com sucesso!");
        })
        .fail(function (jqXHR, textStatus, errorThrown) {
            console.error("Erro ao atualizar evento:", textStatus, errorThrown);
            console.error("Resposta do servidor:", jqXHR.responseText);
            let mensagemErro = "Ocorreu um erro ao atualizar seu evento. Tente novamente.";
            if (jqXHR.responseText) {
                mensagemErro = jqXHR.responseText;
            }
            alert(mensagemErro);
        })
        .always(function () {
            botaoSalvar.prop('disabled', false).text('Salvar Alterações');
        });
}


// === 8. Carga Inicial da Página (DOMContentLoaded) ===
function construirPagina() {
    let main = $('#main-content');
    if (main.length > 0) {
        main.append(
            formatarSecaoLocalEvento(),
            formatarSecaoInfoInicial(),
            formatarSecaoDescricaoEvento(),
            formatarSecaoDataEvento(),
            formatarSecaoIngressos(),
            formatarBotaoSalvar()
        );
    }
    $('body').append(formatarModalIngresso);
    configurarCampoTextoLivre();
    configurarTodasAsMascaras();
}

async function iniciarPaginaEditar() {
    const urlParams = new URLSearchParams(window.location.search);
    eventoId = urlParams.get('id');

    if (!eventoId) {
        alert("ID do evento não encontrado. Você será redirecionado.");
        // window.location.href = 'meusEventos.html'; 
        return;
    }

    construirPagina();

    const token = sessionStorage.getItem('auth-token');
    if (!token) {
        alert("Sua sessão expirou. Por favor, faça login novamente.");
        // window.location.href = 'login.html';
        return;
    }

    try {
        const response = await fetch(`${API_URL_BASE}/eventos/meus-eventos/${eventoId}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
            }
        });

        if (!response.ok) {
            throw new Error(`Falha ao buscar dados do evento: ${response.statusText}`);
        }

        const evento = await response.json();

        const posEvento = (evento.endereco && evento.endereco.latitude)
            ? { lat: parseFloat(evento.endereco.latitude), lng: parseFloat(evento.endereco.longitude) }
            : { lat: -19.933584, lng: -43.950435 };

        await initMap(posEvento);

        preencherFormulario(evento);

    } catch (error) {
        console.error('Erro ao carregar dados do evento:', error);
        alert('Não foi possível carregar os dados do evento. ' + error.message);
    }
}

// === CONFIGURAÇÃO FINAL DO EVENT LISTENER ===
$(document).ready(function () {
    iniciarPaginaEditar();

    // Configurar o event listener do botão salvar UMA ÚNICA VEZ
    $('#btnSalvarIngressoModal').off('click').on('click', handleSalvarIngresso);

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