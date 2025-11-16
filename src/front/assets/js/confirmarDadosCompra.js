//-------------------------------------- Máscaras --------------------------------------
function configurarTodasAsMascaras() {
    VMasker($('.cpf-input')).maskPattern('999.999.999-99');
}

//-------------------------------------- Copiar PIX --------------------------------------
function copiarPix() {
    const texto = $('#pixKey').val();
    const botao = $('.copy-btn');

    navigator.clipboard.writeText(texto).then(() => {
        botao.html('<i class="fa-solid fa-check"></i>').css('color', '#28a745');
        setTimeout(() => {
            botao.html('<i class="fa-regular fa-copy"></i>').css('color', '');
        }, 2000);
    }).catch(err => {
        console.error('Falha ao copiar:', err);
    });
}

//-------------------------------------- Finalizar Compra: Integração com Spring Boot (PUT) --------------------------------------
async function finalizarCompraPIX() {
    const carrinho = JSON.parse(sessionStorage.getItem("carrinho")) || [];
    const token = sessionStorage.getItem('auth-token');

    if (!token) {
        alert("Erro: usuário não autenticado. Faça login novamente.");
        return;
    }

    if (carrinho.length === 0) {
        alert("Erro: Carrinho vazio.");
        return;
    }

    // ---------------- MONTA O DTO DE COMPRA ----------------
    let totalGeral = 0;

    const itemsParaBackend = carrinho.map(item => {
        const valorUni = Number(item.valorUnitario);
        const quantidade = Number(item.quantidade);

        totalGeral += valorUni * quantidade;

        return {
            idIngresso: Number(item.idIngresso),
            quantidadeSolicitada: quantidade,
            valorUni: valorUni
        };
    });

    const realizarCompraDTO = {
        itemsCompra: itemsParaBackend,
        totalCompra: totalGeral
    };

    // ---------------- ENVIA PARA O BACKEND ----------------
    try {
        const response = await fetch("http://localhost:8080/carrinho/comprar", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            },
            body: JSON.stringify(realizarCompraDTO)
        });

        const resposta = await response.text();

        if (response.ok) {
            alert("Compra realizada com sucesso!");

            // limpa carrinho
            sessionStorage.removeItem("carrinho");

            // fecha modal
            $('#modalConfirmarCompra').modal('hide');

            // redireciona
            window.location.href = "meusIngressos.html";
        } else {
            alert("Erro ao finalizar compra: " + resposta);
        }

    } catch (error) {
        console.error(error);
        alert("Erro ao comunicar com o servidor.");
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
            .attr({ type: 'button' })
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
        value: value,
        disabled: true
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
        formatarInput('nome', 'Nome', usuario.nomeCompleto),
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

    const token = sessionStorage.getItem("auth-token");
    const carrinho = JSON.parse(sessionStorage.getItem("carrinho")) || [];

    if (!token) {
        alert("Sessão expirada. Faça login para continuar.");
        window.location.href = "login.html";
        return;
    }

    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio.");
        window.location.href = "carrinho.html";
        return;
    }

    try {
        const resUser = await fetch("http://localhost:8080/usuarios/me", {
            method: "GET",
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        if (!resUser.ok) throw new Error("Erro ao carregar dados do usuário.");

        const usuario = await resUser.json();

        let total = 0;
        carrinho.forEach(item => {
            total += Number(item.valorUnitario) * Number(item.quantidade);
        });

        main.empty();
        let container = $('<div>').addClass('container');

        container.append(
            $('<h1>').addClass('text-center').text('Confirmar Dados'),
            formatarSecaoValores(total),
            formatarSecaoInformacoes(usuario),
            formatarBotaoPagamento()
        );

        main.append(container);
        $('body').append(formatarModalConfirmarCompra());

        configurarTodasAsMascaras();

    } catch (error) {
        console.error(error);
        alert("Erro ao carregar informações.");
        window.location.href = "login.html";
    }
}

//-------------------------------------- Inicialização --------------------------------------
$(document).ready(() => {
    carregarConteudoMain();
});
