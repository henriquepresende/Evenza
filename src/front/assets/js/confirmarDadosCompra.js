//-------------------------------------- Máscaras --------------------------------------
function configurarTodasAsMascaras() {
    VMasker($('.cpf-input')).maskPattern('999.999.999-99');
}

//-------------------------------------- Copiar PIX --------------------------------------
function copiarPix() {
    const texto = $('#pixKey').val();
    const botao = $('.copy-btn');

    const tempInput = $('<input>').val(texto).appendTo('body').select();
    document.execCommand('copy');
    tempInput.remove();

    botao.html('<i class="fa-solid fa-check"></i>').css('color', '#28a745');
    setTimeout(() => {
        botao.html('<i class="fa-regular fa-copy"></i>').css('color', '');
    }, 2000);
}

//-------------------------------------- Finalizar Compra: Integração com Spring Boot (PUT) --------------------------------------
async function finalizarCompraPIX() {
    const carrinho = JSON.parse(sessionStorage.getItem("carrinho")) || [];
    const userToken = sessionStorage.getItem('userToken'); 

    if (carrinho.length === 0) {
        alert("Erro: Carrinho vazio.");
        return;
    }
    if (!userToken) {
        alert("Erro de autenticação: Token de usuário ausente.");
        return;
    }

    let totalGeral = 0;
    const itemsParaBackend = carrinho.map(item => {
        const valorUni = Number(item.valorUnitario || 0);
        const quantidade = Number(item.quantidade || 0);
        totalGeral += valorUni * quantidade;

        return {
            idIngresso: Number(item.idTipoIngresso), 
            quantidadeSolicitada: quantidade,
            valorUni: valorUni 
        };
    });

    const realizarCompraDTO = {
        itemsCompra: itemsParaBackend,
        totalCompra: totalGeral.toFixed(2) 
    };

    const endpointUrl = `http://localhost:8080/carrinho/comprar`;

    try {
        const response = await fetch(endpointUrl, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + userToken 
            },
            body: JSON.stringify(realizarCompraDTO)
        });

        const responseText = await response.text(); 

        if (response.ok) {
            alert(responseText); 
            sessionStorage.removeItem("carrinho");
            $('#modalConfirmarCompra').modal('hide'); 
            window.location.href = `pagina-de-sucesso.html`; 

        } else {
            alert(`Falha na Compra: ${responseText}`);
            $('#modalConfirmarCompra').modal('hide'); 
        }
    } catch (error) {
        console.error("Erro de comunicação/rede:", error);
        alert("Erro de comunicação com o servidor. Verifique a conexão.");
        $('#modalConfirmarCompra').modal('hide');
    }
}


//-------------------------------------- Modal PIX --------------------------------------
function formatarModalConfirmarCompra() {
    const modal = $('<div>')
        .addClass('modal fade')
        .attr({
            id: 'modalConfirmarCompra',
            tabindex: '-1',
            'aria-labelledby': 'modalConfirmarCompraLabel',
            'aria-hidden': 'true'
        });

    const modalDialog = $('<div>').addClass('modal-dialog modal-dialog-centered');
    const modalContent = $('<div>').addClass('modal-content');

    const modalHeader = $('<div>').addClass('modal-header').append(
        $('<h4>').addClass('modal-title').attr('id', 'modalConfirmarCompraLabel').text('Confirmar Pagamento'),
        $('<button>').addClass('btn-close').attr({
            type: 'button',
            'data-bs-dismiss': 'modal',
            'aria-label': 'Close'
        })
    );

    const modalBody = $('<div>').addClass('modal-body').append(
        $('<p>').addClass('text-center').html(`Realize o pagamento via PIX<br>e clique em "Confirmar Compra".`),
        $('<img>').attr({ src: '../assets/img/QRcodeBase.png', id: 'img-qrcode' }),
        $('<div>').addClass('copy-text-box').append(
            $('<input>').attr({
                type: 'text',
                id: 'pixKey',
                readonly: true,
                value: '00020126580014br.gov.bcb.pix0136a6d6-8888-4444-9999-123456789abc5204000053039865802BR5913NOME COMPLETO6009SAO PAULO62070503***6304ABCD'
            }),
            $('<button>').addClass('copy-btn').attr('id', 'copyBtn').append(
                $('<i>').addClass('fa-regular fa-copy')
            ).on('click', copiarPix)
        )
    );

    const modalFooter = $('<div>').addClass('modal-footer').append(
        $('<button>')
            .addClass('btn btn-secondary mx-auto compra')
            .attr({
                type: 'button',
                'data-bs-dismiss': 'modal'
            })
            .text('Confirmar Compra')
            .on('click', finalizarCompraPIX) 
    );

    modalContent.append(modalHeader, modalBody, modalFooter);
    modalDialog.append(modalContent);
    modal.append(modalDialog);

    return modal;
}

//-------------------------------------- Criar Input --------------------------------------
function formatarInput(id, labelText, value = "") {
    let div = $('<div>').addClass('row mb-3');
    let label = $('<label>').attr('for', id).text(labelText);
    let input = $('<input>').attr({
        type: 'text',
        class: 'form-control',
        id: id,
        value: value
    });

    if (id === 'CPF') input.addClass('cpf-input');

    return div.append(label, input);
}

//-------------------------------------- Seção Valores --------------------------------------
function formatarSecaoValores(total) {
    return $('<div>').attr('id', 'valor-ingressos').append(
        $('<div>').attr('id', 'valor-bruto').append(
            $('<h3>').text('Total dos Ingressos:'),
            $('<p>').text(`R$ ${total.toFixed(2)}`)
        )
    );
}

//-------------------------------------- Informações do Comprador --------------------------------------
function formatarSecaoInformacoes(usuario) {
    let container = $('<div>').attr('id', 'container-evento');

    container.append(
        formatarInput('nome', 'Nome', usuario.nome),
        formatarInput('email', 'E-Mail', usuario.email),
        formatarInput('CPF', 'CPF', usuario.cpf)
    );

    return $('<div>').addClass('informacoes-ingresso').append(container);
}

//-------------------------------------- Botão Pagamento --------------------------------------
function formatarBotaoPagamento() {
    return $('<div>').addClass('row g-3').append(
        $('<div>').addClass('d-grid col-12').append(
            $('<button>').attr({
                type: 'submit',
                id: 'botao-pagamento',
                'data-bs-toggle': 'modal',
                'data-bs-target': '#modalConfirmarCompra'
            }).text('Ir para o Pagamento')
        )
    );
}

//-------------------------------------- Montagem da Tela --------------------------------------
async function carregarConteudoMain() {
    const main = $('#main-content');
    if (!main.length) return;
    const usuarioId = sessionStorage.getItem("usuarioId");
    const carrinho = JSON.parse(sessionStorage.getItem("carrinho")) || [];

    if (!usuarioId) {
        alert("Usuário não autenticado!");
        return;
    }

    try {
        const resUser = await fetch(`http://localhost:8080/usuarios/${usuarioId}`);
        const usuario = await resUser.json();
        let total = 0;
        carrinho.forEach(item => {
            const valor = Number(item.valorUnitario || 0);
            const quant = Number(item.quantidade || 0);
            total += valor * quant;
        });

        // ---------- [FIM DA MODIFICAÇÃO] ----------

        // Montagem da página (idêntica ao original)
        main.empty();
        let container = $('<div>').addClass('container');

        container.append(
            $('<h1>').addClass('text-center').text('Confirmar Dados'),
            formatarSecaoValores(total), // Esta função agora recebe o 'total' calculado
            formatarSecaoInformacoes(usuario),
            formatarBotaoPagamento()
        );

        main.append(container);
        $('body').append(formatarModalConfirmarCompra());

        configurarTodasAsMascaras();

    } catch (error) {
        console.error(error);
        alert("Erro ao carregar informações.");
    }
}

//-------------------------------------- Inicialização --------------------------------------
$(document).ready(() => {
    carregarConteudoMain();
});