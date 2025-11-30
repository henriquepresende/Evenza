const API_URL = "http://localhost:8080/eventos/criar"

//-------------------------------------- Função utilidade para criação de máscaras ----------------------
function configurarTodasAsMascaras() {

    VMasker($('.time-input')).maskPattern('99:99');

    VMasker($('.cep-input')).maskPattern('99999-999');

    VMasker($('.money-input')).maskMoney({
        unit: 'R$',
        decimal: ',',
        delimeter: '.'
    });
}

// -------------------------------------------- Todas as funções para seção 1 ------------------------------------------------
// Função para inicialização do mapa (falta configurar o marker que aparecerá após o usuário inserir os dados)

let map;
let marker;

async function initMap() {
    try {
        // Importa as classes necessárias de forma assíncrona

        const { Map } = await google.maps.importLibrary("maps"); // Importa o Mapa
        const { AdvancedMarkerElement, PinElement } = await google.maps.importLibrary("marker");

        const position = {
            lat: -19.933584,
            lng: -43.950435
        };

        map = new google.maps.Map(document.getElementById('maps'), {
            zoom: 15,
            center: position,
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
            position: position,
            content: pin.element,
            title: 'Local do Evento'
        });

    } catch (error) {
        console.error('Erro ao inicializar mapa:', error);
    }
}

//Váriaveis globais de lat e long
let lat;
let lng;

async function buscarCoordenadasPorEndereco() {
    const { Geocoder } = await google.maps.importLibrary("geocoding");
    const geocoder = new Geocoder();

    const endereco = $('#local-endereco').val();
    const numero = $('#local-numero').val();
    const bairro = $('#local-bairro').val();
    const cidade = $('#local-cidade').val();
    const estado = $('#local-uf-button').text(); // Pega o texto do botão do dropdown
    const cep = $('#local-cep').val();

    // 3. Monta a string de endereço (só busca se tiver dados mínimos)
    // O Geocoder é inteligente, quanto mais informação, melhor.
    if (!endereco || !numero || !cidade || !estado) {
        console.log("Dados de endereço insuficientes para buscar coordenadas.");
        return;
    }

    const addressString = `${endereco}, ${numero}, ${bairro}, ${cidade}, ${estado}, ${cep}`;
    console.log("Buscando coordenadas para:", addressString);

    // 4. Chama a API
    try {
        const { results } = await geocoder.geocode({ address: addressString });


        if (results && results.length > 0) {
            console.log(`Coordenadas encontradas: Lat: ${lat}, Lng: ${lng}`);
            const location = results[0].geometry.location;
            lat = location.lat();
            lng = location.lng();
            // 5. Atualiza o mapa
            const newPosition = { lat: lat, lng: lng };
            if (map && marker) {
                map.setCenter(newPosition);
                map.setZoom(17); // Dá um zoom maior no local
                marker.position = newPosition; // Move o marcador
            }

        } else {
            console.warn("Nenhum resultado encontrado para o endereço:", addressString);
        }
    } catch (e) {
        console.error("Erro no Geocoding: ", e);
    }
}

// Função de formatação da sessão 1 e seus elementos
let estadoSelecionado;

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
        "AC", "AL", "AP",
        "AM", "BA", "CE",
        "DF", "ES", "GO",
        "MA", "MT", "MS",
        "MG", "PA", "PB",
        "PR", "PE", "PI",
        "RJ", "RN", "RS",
        "RO", "RR", "SC",
        "SP", "SE", "TO"
    ]

    inputs.forEach(inputData => {
        let row = $('<div>').addClass('row mb-3 justify-content-start');
        let col = $('<div>').addClass('col-6');
        let input = $('<input>').attr({
            type: 'text',
            class: 'form-control',
            placeholder: inputData.placeholder,
            'aria-label': inputData.placeholder,
            id: inputData.id
        });

        if (inputData.className) {
            input.addClass(inputData.className);
        }

        col.append(input);
        row.append(col);
        containerInputs.append(row);
    });

    let rowEstado = $('<div>').addClass('row mb-3 justify-content-start mb-3');
    let colEstado = $('<div>').addClass('col-3 btn-group dropend');
    let dropdownBtn = $('<button>').addClass('btn btn-light text-start dropdown-toggle w-100')
        .attr('type', 'button')
        .attr('data-bs-toggle', 'dropdown')
        .attr('aria-expanded', 'false')
        .attr('id', 'local-uf-button')
        .text('Estado');

    let dropdownMenu = $('<ul>').addClass('dropdown-menu')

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

// -------------------------------------------- Todas as funções para seção 2 ------------------------------------------------
// Função para Remover miniatura da Imagem do upload do usuário
function removerMiniatura() {
    const uploadArea = $(this).closest('.upload-area');
    uploadArea.find('img').remove();
    bannerEventBase64 = null;

    let inputUpload = $('<input>').attr({
        type: 'file',
        id: 'fileInput',
        multiple: true,
        accept: 'image/*'
    });
    let labelUpload = $('<label>').addClass('upload-label').attr('for', 'fileInput').html('<div class="upload-icon"><i class="fa-solid fa-cloud-arrow-up"></i></div><p>Clique ou arraste a imagem aqui</p>');

    uploadArea.append(inputUpload, labelUpload)
    configurarUpdateImagem(uploadArea, inputUpload)
    $('.close-btn').hide();
}

//Função para reformatar a área de upload
function restauraUpload(uploadArea) {
    let inputUpload = $('<input>').attr({
        type: 'file',
        id: 'fileInput',
        multiple: true,
        accept: 'image/*'
    });
    let labelUpload = $('<label>').addClass('upload-label').attr('for', 'fileInput')
        .html(`<div class="upload-icon"><i class="fa-solid fa-cloud-arrow-up"></i></div>
        <p>Clique ou arraste a imagem aqui</p>
        <p class="text-danger mt-2">Arquivo inválido! Selecione apenas imagens.</p>`);

    uploadArea.append(inputUpload, labelUpload)
    configurarUpdateImagem(uploadArea, inputUpload)
}

// variável global foto 64base
let bannerEventBase64 = null;

//Função de Manipulação dos Arquivos do usuário
function manipularArquivos(files) {
    const uploadArea = $('.upload-area');
    const closeBtn = uploadArea.find('.close-btn');

    uploadArea.empty();
    uploadArea.css({
        'background-color': 'transparent'
    });

    bannerEventBase64 = null;
    closeBtn.show();

    for (const file of files) {
        if (file.type.startsWith('image/')) {
            const reader = new FileReader();

            reader.onload = function (e) {
                const base64String = e.target.result;
                bannerEventBase64 = base64String;

                const img = $('<img>').attr('src', base64String).css({
                    'width': '100%',
                    'height': '100%',
                    'object-fit': 'contain',
                    'display': 'block',
                    'border-radius': '8px'
                });

                const closeBtn = $('<span>')
                    .addClass('close-btn')
                    .html('<i class="fa-solid fa-xmark"></i>')
                    .on('click', removerMiniatura)
                    .show(); // já deixa visível

                uploadArea.append(img, closeBtn);
            };

            reader.readAsDataURL(file);

        } else {

            restauraUpload(uploadArea);
            closeBtn.hide();

        }
    }
}

// Funções de Upload de imagem, por meio do explorador de arquivos ou arrastando
function configurarUpdateImagem(rowUpload, inputUpload) {

    rowUpload.on('dragover', function (e) {
        e.preventDefault();
        rowUpload.addClass('highlight');
    });

    rowUpload.on('dragleave', function (e) {
        e.preventDefault();
        rowUpload.removeClass('highlight');
    });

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

//Função que formata a seção 2 e seus elementos
function formatarSecaoInfoInicial() {
    let section = $('<div>').addClass('info-inicial');
    let titulo = $('<h2>').text('2. Informações Iniciais');

    // Campo Nome do Evento
    let rowNomeEvento = $('<div>').addClass('row g-3 justify-content-start');
    let colNomeEvento = $('<div>').addClass('col-4 mb-3');
    let inputNomeEvento = $('<input>').attr({
        type: 'text',
        class: 'form-control',
        placeholder: 'Nome do Evento',
        'aria-label': 'First name',
        id: 'nome-evento'
    });
    colNomeEvento.append(inputNomeEvento);
    rowNomeEvento.append(colNomeEvento);

    // Upload do Evento
    let rowUpload = $('<div>').addClass('row g-3 justify-content-start');
    let colUpload = $('<div>').addClass('col-4');
    let uploadAreaContainer = $('<div>').addClass('upload-area');

    let inputUpload = $('<input>').attr({
        type: 'file',
        id: 'fileInput',
        multiple: true,
        accept: 'image/*'
    });
    let labelUpload = $('<label>').addClass('upload-label').attr('for', 'fileInput').html('<div class="upload-icon"><i class="fa-solid fa-cloud-arrow-up"></i></div><p>Clique ou arraste a imagem aqui</p>');


    uploadAreaContainer.append(inputUpload, labelUpload);
    colUpload.append(uploadAreaContainer);
    rowUpload.append(colUpload);

    configurarUpdateImagem(rowUpload, inputUpload);

    let rowGenero = $('<div>').addClass('row g-6 justify-content-start mb-3');
    let colGenero = $('<div>').addClass('col-4 btn-group dropend');
    let dropdownBtnGenero = $('<button>').addClass('btn btn-light text-start dropdown-toggle w-100').attr('type', 'button').attr('data-bs-toggle', 'dropdown').attr('aria-expanded', 'false').text('Genero').attr('id', 'dropdown-genero');
    let dropdownMenuGenero = $('<ul>').addClass('dropdown-menu');

    $.get("http://localhost:8080/utils/generos")
        .done(function (generos) {

            dropdownMenuGenero.empty(); // Limpa o menu (caso algo dê errado)

            generos.forEach(genero => {
                // Para cada gênero, cria um item no dropdown
                let item = $('<li>').append(
                    $('<button>').addClass('dropdown-item').attr('type', 'button')
                        .text(formatarNomeGenero(genero)) // Formata para ficar bonito (ex: "Festa")
                        .on('click', function () {
                            dropdownBtnGenero.text(formatarNomeGenero(genero));
                            // Salva o valor REAL (ex: "FESTA") no próprio botão
                            dropdownBtnGenero.data('valor-real', genero);
                        })
                );
                dropdownMenuGenero.append(item);
            });

            dropdownBtnGenero.text('Gênero').prop('disabled', false);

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

function formatarNomeGenero(generoEnum) {
    if (!generoEnum) return '';
    let palavras = generoEnum.toLowerCase().split('_');
    return palavras.map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
}


// -------------------------------------------- Todas as funções para seção 3 ------------------------------------------------
function configurarCampoTextoLivre() {
    const toolbarOptions = [
        ['bold', 'italic', 'underline'],
        [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
        [{ 'color': [] }, { 'background': [] }],
        [{ 'font': [] }],
        [{ 'align': [] }],

        [{ 'list': 'ordered' }, { 'list': 'bullet' }, { 'list': 'check' }],
        [{ 'indent': '-1' }, { 'indent': '+1' }],

        ['clean']
    ];

    const quill = new Quill('#editor', {
        modules: {
            toolbar: toolbarOptions
        },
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

// -------------------------------------------- Todas as funções para seção 4 ------------------------------------------------

function formatarSecaoDataEvento() {
    let section = $('<div>').addClass('data-evento');
    let titulo = $('<h2>').text('4. Data do Evento');
    let row = $('<div>').addClass('row g-4 justify-content-start');
    let inputs = [{
        placeholder: 'Data Inicio',
        type: 'date',
        id: 'data-inicio'
    }, {
        placeholder: 'Horário Inicio',
        type: 'text',
        class: 'col-2 mb-3 data-inicio ',
        isTimeInput: true,
        id: 'horario-inicio'
    }, {
        placeholder: 'Data Fim',
        type: 'date',
        id: 'data-fim'
    }, {
        placeholder: 'Horário Fim',
        type: 'text',
        isTimeInput: true,
        id: 'horario-fim'
    }];

    inputs.forEach(inputData => {
        let col = $('<div>').addClass('col-2 mb-3');
        if (inputData.class) {
            col.addClass(inputData.class);
        }
        let input = $('<input>').attr({
            type: 'text',
            class: 'form-control',
            placeholder: inputData.placeholder,
            id: inputData.id
        });

        if (inputData.type === 'date') {
            input.attr('onfocus', "(this.type='date')");
        }
        if (inputData.isTimeInput) {
            input.addClass('time-input');
        }

        col.append(input);
        row.append(col);
    });
    section.append(titulo, row);
    return section;
}


// -------------------------------------------- Todas as funções para seção 5 ------------------------------------------------
// Função para criação do card do ingresso após os dados serem inseridos pelo usuário
let ingressosArray = [];

function criarCardIngresso() {

    const tituloIngresso = $('#NomeIngresso').val().trim();
    const quantidadeIngresso = $('#quantidadeIngresso').val().trim();
    const valorIngresso = $('#valorIngresso').val().trim();
    const valorTotalIngresso = $('#valorTotalIngresso').val().trim();
    const dataInicioVenda = $('#formIngresso input[placeholder="Data Inicio"]').val();
    const horarioInicioVenda = $('#formIngresso input[placeholder="Horário Inicio"]').val();
    const dataFimVenda = $('#formIngresso input[placeholder="Data Fim"]').val();
    const horarioFimVenda = $('#formIngresso input[placeholder="Horário Fim"]').val();

    const inicioIngresso = (dataInicioVenda && horarioInicioVenda) ? `${dataInicioVenda}T${horarioInicioVenda}` : null;
    const fimIngresso = (dataFimVenda && horarioFimVenda) ? `${dataFimVenda}T${horarioFimVenda}` : null;

    if (!tituloIngresso || !quantidadeIngresso || !valorIngresso || !dataInicioVenda || !horarioInicioVenda || !dataFimVenda || !horarioFimVenda) {
        alert('Por favor, preencha todos os campos do ingresso.');
        return;
    }

    const valorNumerico = parseFloat(valorIngresso.replace('R$', '').replace('.', '').replace(',', '.'));

    const tempId = Date.now();
    const ingressoDTO = {
        tempId: tempId,
        idIngr: null,
        nomeIngr: tituloIngresso,
        quantDisponivel: parseInt(quantidadeIngresso),
        valorIngr: valorNumerico,
        inicioIngresso: inicioIngresso,
        fimIngresso: fimIngresso
    };

    ingressosArray.push(ingressoDTO);

    const sectionIngressos = $('.ingressos-evento'); // Adicionado
    const cardIngresso = $('<div>').addClass('card mb-3 col-7');
    cardIngresso.data('temp-id', tempId);
    const cardBody = $('<div>').addClass('card-body row justify-content-between align-items-start');


    const cardContent = $('<div>').addClass('d-flex flex-row col-11 justify-content-between');
    const titulo = $('<h5>').addClass('card-title').text(tituloIngresso);
    const quantidade = $('<h5>').addClass('card-text').text(`Quantidade: ${quantidadeIngresso}`);
    const valor = $('<h5>').addClass('card-text').text(`Valor: ${valorTotalIngresso}`);

    cardContent.append(titulo, quantidade, valor);

    const deleteButton = $('<button>').addClass('btn-close justify-self-end').attr('type', 'button').attr('aria-label', 'Close');
    deleteButton.on('click', function () {
        const idParaDeletar = $(this).closest('.card').data('temp-id');
        ingressosArray = ingressosArray.filter(ing => ing.tempId !== idParaDeletar);
        // Remove o card da tela (DOM)
        $(this).closest('.card').remove();
    });

    cardBody.append(cardContent, deleteButton);
    cardIngresso.append(cardBody);

    const botaoAdicionar = sectionIngressos.find('button.btn-primary').parent().parent();

    botaoAdicionar.before(cardIngresso);

    $('#modalIngresso').modal('hide');

    $('#formIngresso')[0].reset();
    $('#valorTotalIngresso').val('R$ 0,00');
}

// Função para criação do Modal/Pop up para adicionar ingressos
function formatarModalIngresso() {
    const modal = $('<div>').addClass('modal fade').attr({
        'id': 'modalIngresso',
        'tabindex': '-1',
        'aria-labelledby': 'modalIngressoLabel',
        'aria-hidden': 'true'
    });

    const modalDialog = $('<div>').addClass('modal-dialog modal-xl modal-dialog-centered');
    const modalContent = $('<div>').addClass('modal-content');
    const modalHeader = $('<div>').addClass('modal-header');
    const modalBody = $('<div>').addClass('modal-body');
    const modalFooter = $('<div>').addClass('modal-footer');

    const modalTitle = $('<h3>').addClass('modal-title').attr('id', 'modalIngressoLabel').text('Criar ingresso');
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
    const saveBtnFooter = $('<button>').addClass('btn btn-primary').attr('type', 'button').text('Criar ingresso').on('click', criarCardIngresso);

    modalHeader.append(modalTitle, closeBtnHeader);
    modalFooter.append(closeBtnFooter, saveBtnFooter);
    modalContent.append(modalHeader, modalBody, modalFooter);
    modalDialog.append(modalContent);
    modal.append(modalDialog);

    return modal;
}

// Função para criar a seção "5. Ingressos"
function formatarSecaoIngressos() {
    let section = $('<div>').addClass('ingressos-evento');
    let titulo = $('<h2>').text('5. Ingressos');
    let row = $('<div>').addClass('row g-3 justify-content-start');
    let col = $('<div>').addClass('d-grid gap-2 col-2');
    let button = $('<button>')
        .addClass('btn btn-primary')
        .attr({
            'type': 'button',
            'data-bs-toggle': 'modal',
            'data-bs-target': '#modalIngresso'
        })
        .html('<i class="fa-solid fa-plus"></i> Adicionar Ingresso');
    col.append(button);
    row.append(col);
    section.append(titulo, row);
    return section;
}



// ---------------------------Criação do botão Final de salvar (falta conexão com os dados posteriormente)-------------------------------------
function formatarBotaoSalvar() {
    let divBotao = $('<section>').addClass('d-grid gap-2 col-2 mx-auto');
    let botaoLogin = $('<button>').attr({
        type: 'submit',
        class: 'btn btn-primary btn-lg',
        id: 'botao-salvar'
    }).text('Salvar Evento');

    botaoLogin.click(enviarRequisicao)
    return divBotao.append(botaoLogin)
}

function enviarRequisicao() {

    const botaoSalvar = $('#botao-salvar');
    botaoSalvar.prop('disabled', true).text('Salvando...');

    // Captando dados sobre localização do evento
    const nomeLocalEvent = $('#local-nome').val();
    const cepEvent = $('#local-cep').val().replace(/\D/g, '')
    const ruaEvent = $('#local-endereco').val()
    const numeroEvent = $('#local-numero').val()
    const complementoEvent = $('#local-complemento').val()
    const bairroEvent = $('#local-bairro').val()
    const cidadeEvent = $('#local-cidade').val()

    const endereco = {
        cep: cepEvent,
        rua: ruaEvent,
        numero: numeroEvent,
        bairro: bairroEvent,
        complemento: complementoEvent,
        cidade: cidadeEvent,
        uf: estadoSelecionado,
        latitude: lat,
        longitude: lng
    }

    // Captação dados básicos (foto + genero + nome)
    const nomeEvent = $('#nome-evento').val();
    const generoEvento = $('#dropdown-genero').data('valor-real');
    const bannerEvent = bannerEventBase64;

    // Captação descrição evento
    const descricaoEvent = $('#editor .ql-editor').html();

    // Captação data e horário
    const dataInicioVal = $('#data-inicio').val(); // Ex: "2025-12-01"
    const horarioInicioVal = $('#horario-inicio').val(); // Ex: "20:00"
    const dataFimVal = $('#data-fim').val();
    const horarioFimVal = $('#horario-fim').val();

    const inicioEvento = (dataInicioVal && horarioInicioVal) ? `${dataInicioVal}T${horarioInicioVal}` : null;
    const fimEvento = (dataFimVal && horarioFimVal) ? `${dataFimVal}T${horarioFimVal}` : null;

    // Captação dados de ingressos
    let ingressosParaEnviar = JSON.parse(JSON.stringify(ingressosArray));
    ingressosParaEnviar.forEach(ing => delete ing.tempId);

    const eventoCriarDTO = {
        endereco: endereco,
        nomeEvent: nomeEvent,
        nomeLocalEvent: nomeLocalEvent,
        bannerEvent: bannerEvent,
        generoEvento: generoEvento,
        descricaoEvent: descricaoEvent,
        inicioEvento: inicioEvento,
        fimEvento: fimEvento,
        ingressos: ingressosParaEnviar
    }

    const token = sessionStorage.getItem('auth-token');
    if (!token) {
        alert("Sua sessão expirou. Por favor, faça login novamente.");
        botaoSalvar.prop('disabled', false).text('Salvar Evento');
        return;
    }

    $.ajax({
        url: API_URL,
        type: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        data: JSON.stringify(eventoCriarDTO),
    })
        .done(function (response) {
            console.log("Evento criado:", response);
            alert("Evento criado com sucesso!");
            window.location.href = "meusEventos.html"
        })
        .fail(function (jqXHR, textStatus, errorThrown) {
            // Erro (HTTP 4xx, 5xx)
            console.error("Erro ao criar evento:", textStatus, errorThrown);
            console.error("Resposta do servidor:", jqXHR.responseText);

            let mensagemErro = "Ocorreu um erro ao criar seu evento. Tente novamente.";

            if (jqXHR.responseText) {
                mensagemErro = jqXHR.responseText;
            }

            alert(mensagemErro);
        })
        .always(function () {
            botaoSalvar.prop('disabled', false).text('Salvar Evento');
        });

}


//--------------------------- Função principal para carregar o conteúdo na página -------------------------------------------------------------
function carregarPaginaCriarEvento() {
    let main = $('#main-content');
    if (main.length > 0) {
        main.append(formatarSecaoLocalEvento(), formatarSecaoInfoInicial(), formatarSecaoDescricaoEvento(), formatarSecaoDataEvento(), formatarSecaoIngressos(), formatarBotaoSalvar());
    }

    $('body').append(formatarModalIngresso);

    initMap();

    configurarCampoTextoLivre();

    configurarTodasAsMascaras();
}

//-------------------------------- Quando o documento estiver pronto, execute a função para carregar o conteúdo --------------------------------
$(document).ready(function () {
    carregarPaginaCriarEvento();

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