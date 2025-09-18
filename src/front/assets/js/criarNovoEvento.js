async function initMap() {
    try {
        // Importa as classes necessárias de forma assíncrona
        const {
            AdvancedMarkerElement,
            PinElement
        } = await google.maps.importLibrary("marker");

        const position = {
            lat: -19.933584,
            lng: -43.950435
        };

        const map = new google.maps.Map(document.getElementById('maps'), {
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

    } catch (error) {
        console.error('Erro ao inicializar mapa:', error);
    }
}


function removerMiniatura() {
    const uploadArea = $(this).closest('.upload-area');
    uploadArea.find('img').remove();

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

function manipularArquivos(files) {
    const uploadArea = $('.upload-area');
    const closeBtn = uploadArea.find('.close-btn');

    uploadArea.empty();
    uploadArea.css({
        'background-color': 'transparent'
    });

    closeBtn.show();

    for (const file of files) {
        if (file.type.startsWith('image/')) {
            const reader = new FileReader();

            reader.onload = function (e) {
                const img = $('<img>').attr('src', e.target.result).css({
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

function formatarSecaoLocalEvento() {
    let section = $('<div>').addClass('local-evento');
    let titulo = $('<h2>').text('1. Local do Evento');
    let container = $('<div>').attr('id', 'container-evento');
    let containerInputs = $('<div>').attr('id', 'container-inputs')
    let mapa = $('<div>').attr('id','maps');
    let inputs = [
        'Nome do Local', 'CEP', 'Endereço', 'Número', 'Complemento', 'Bairro', 'Cidade'
    ];
    const estadosBrasil = [
        "Acre", "Alagoas", "Amapá",
        "Amazonas", "Bahia", "Ceará",
        "Distrito Federal", "Espírito Santo", "Goiás",
        "Maranhão", "Mato Grosso", "Mato Grosso do Sul",
        "Minas Gerais", "Pará", "Paraíba",
        "Paraná", "Pernambuco", "Piauí",
        "Rio de Janeiro", "Rio Grande do Norte", "Rio Grande do Sul",
        "Rondônia", "Roraima", "Santa Catarina",
        "São Paulo", "Sergipe", "Tocantins"
    ]

    inputs.forEach(placeholder => {
        let row = $('<div>').addClass('row mb-3 justify-content-start');
        let col = $('<div>').addClass('col-6');
        let input = $('<input>').attr({
            type: 'text',
            class: 'form-control',
            placeholder: placeholder,
            'aria-label': placeholder
        });
        col.append(input);
        row.append(col);
        containerInputs.append(row);
    });

    let rowEstado = $('<div>').addClass('row mb-3 justify-content-start mb-3');
    let colEstado = $('<div>').addClass('col-3 btn-group dropend');
    let dropdownBtn = $('<button>').addClass('btn btn-light text-start dropdown-toggle w-100').attr('type', 'button').attr('data-bs-toggle', 'dropdown').attr('aria-expanded', 'false').text('Estado');
    let dropdownMenu = $('<ul>').addClass('dropdown-menu')
    estadosBrasil.forEach(estado => {
        dropdownMenu.append($('<li>').append(
            $('<button>').addClass('dropdown-item').attr('type', 'button').text(estado).on('click', function () {
                dropdownBtn.text(estado);
            })
        ))
    })

    colEstado.append(dropdownBtn, dropdownMenu);
    rowEstado.append(colEstado);
    container.append(containerInputs,mapa);
    section.append(titulo, container, rowEstado);
    return section;
}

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
        'aria-label': 'First name'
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
    let dropdownBtnGenero = $('<button>').addClass('btn btn-light text-start dropdown-toggle w-100').attr('type', 'button').attr('data-bs-toggle', 'dropdown').attr('aria-expanded', 'false').text('Genero');
    let dropdownMenuGenero = $('<ul>').addClass('dropdown-menu').append(
        $('<li>').append($('<button>').addClass('dropdown-item').attr('type', 'button').text('Action')),
        $('<li>').append($('<button>').addClass('dropdown-item').attr('type', 'button').text('Another action')),
        $('<li>').append($('<button>').addClass('dropdown-item').attr('type', 'button').text('Something else here'))
    );
    colGenero.append(dropdownBtnGenero, dropdownMenuGenero);
    rowGenero.append(colGenero);

    // Monta toda a seção
    section.append(titulo, rowNomeEvento, rowUpload, rowGenero);

    return section;
}

// Função para criar a seção "3. Descrição do Evento"
function formatarSecaoDescricaoEvento() {
    let section = $('<div>').addClass('descricao-evento');
    let titulo = $('<h2>').text('3. Descrição do Evento');
    let row = $('<div>').addClass('row g-3 justify-content-start');
    let form = $('<form>');
    let formGroup = $('<div>').addClass('form-group');
    let textarea = $('<textarea>').attr('id', 'summernote').attr('name', 'editordata');

    formGroup.append(textarea);
    form.append(formGroup);
    row.append(form);
    section.append(titulo, row);
    return section;
}

// Função para criar a seção "4. Data do Evento"
function formatarSecaoDataEvento() {
    let section = $('<div>').addClass('data-evento');
    let titulo = $('<h2>').text('4. Data do Evento');
    let row = $('<div>').addClass('row g-4 justify-content-start');
    let inputs = [{
        placeholder: 'Data Inicio',
        type: 'date'
    }, {
        placeholder: 'Horário Inicio',
        type: 'text',
        class: 'col-2 mb-3 data-inicio'
    }, {
        placeholder: 'Data Fim',
        type: 'date'
    }, {
        placeholder: 'Horário Fim',
        type: 'text'
    }];
    inputs.forEach(inputData => {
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
        col.append(input);
        row.append(col);
    });
    section.append(titulo, row);
    return section;
}

// Função para criar a seção "5. Ingressos"
function formatarSecaoIngressos() {
    let section = $('<div>').addClass('ingressos-evento');
    let titulo = $('<h2>').text('5. Ingressos');
    let row = $('<div>').addClass('row g-3 justify-content-start');
    let col = $('<div>').addClass('d-grid gap-2 col-2');
    let button = $('<button>').addClass('btn btn-primary').attr('type', 'submit').html('<i class="fa-solid fa-plus"></i> Adicionar Ingresso');
    col.append(button);
    row.append(col);
    section.append(titulo, row);
    return section;
}

// Função principal para carregar o conteúdo na página
function carregarPaginaCriarEvento() {
    let main = $('#main-content');
    if (main.length > 0) {
        main.append(formatarSecaoLocalEvento(), formatarSecaoInfoInicial(), formatarSecaoDescricaoEvento(), formatarSecaoDataEvento(), formatarSecaoIngressos());
    }
    initMap();
}

// Quando o documento estiver pronto, execute a função para carregar o conteúdo
$(document).ready(function () {
    carregarPaginaCriarEvento();

});