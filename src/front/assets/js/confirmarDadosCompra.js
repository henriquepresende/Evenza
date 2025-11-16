//-------------------------------------- Máscaras --------------------------------------
function configurarTodasAsMascaras() {
    // VMasker não é nativo, mas mantive sua chamada
    VMasker($('.cpf-input')).maskPattern('999.999.999-99');
}

//-------------------------------------- Copiar PIX --------------------------------------
function copiarPix() {
    const texto = $('#pixKey').val();
    const botao = $('.copy-btn');

    // Usando a API mais moderna de Clipboard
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
    
    // [MODIFICAÇÃO 1: Padronização do nome do token]
    const token = sessionStorage.getItem('auth-token'); // Estava 'userToken'

    if (carrinho.length === 0) {
        alert("Erro: Carrinho vazio.");
        return;
    }
    if (!token) {
        alert("Erro de autenticação: Token de usuário ausente.");
        return;
    }

    let totalGeral = 0;
    const itemsParaBackend = carrinho.map(item => {
        const valorUni = Number(item.valorUnitario || 0);
        const quantidade = Number(item.quantidade || 0);
        totalGeral += valorUni * quantidade;

        // Ajuste no nome do campo (idIngresso) para bater com o carrinho.js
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

    const endpointUrl = `http://localhost:8080/carrinho/comprar`;

    try {
        const response = await fetch(endpointUrl, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + token // Usando a variável 'token'
            },
            body: JSON.stringify(realizarCompraDTO)
        });

        const responseText = await response.text(); 

        if (response.ok) {
            alert(responseText); 
            sessionStorage.removeItem("carrinho");
            $('#modalConfirmarCompra').modal('hide'); 
            // Sugestão: redirecionar para 'meus-ingressos.html'
            window.location.href = `meusIngressos.html`; 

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
                type: 'button'
                // Removido 'data-bs-dismiss' para o modal não fechar se o fetch falhar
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
        value: value,
        disabled: true // Desabilita os campos, pois são apenas de confirmação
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
        // OBS: A taxa de serviço de R$ 5,00 do screenshot não está sendo calculada aqui.
        // Se necessário, o cálculo do 'total' em carregarConteudoMain deve ser ajustado.
    );
}

//-------------------------------------- Informações do Comprador --------------------------------------
function formatarSecaoInformacoes(usuario) {
    let container = $('<div>').attr('id', 'container-evento');

    container.append(
        // [MODIFICAÇÃO 2: Ajuste para o DTO (nomeCompleto)]
        formatarInput('nome', 'Nome', usuario.nomeCompleto), // Estava usuario.nome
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

    // [MODIFICAÇÃO 3: Lógica de busca de usuário corrigida]
    
    // 1. Busca o TOKEN (como o login.js salva)
    const token = sessionStorage.getItem("auth-token");
    
    // 2. Busca o CARRINHO (lógica mantida)
    const carrinho = JSON.parse(sessionStorage.getItem("carrinho")) || [];

    if (!token) {
        alert("Sessão expirada. Faça login para continuar.");
        window.location.href = 'login.html'; // Redireciona para login
        return;
    }
    
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio.");
        window.location.href = 'carrinho.html'; // Redireciona para o carrinho
        return;
    }

    try {
        // 3. Usa o TOKEN e o endpoint /usuarios/me (como no UsuarioController.java)
        const resUser = await fetch(`http://localhost:8080/usuarios/me`, {
            method: 'GET',
            headers: {
                'Authorization': 'Bearer ' + token
            }
        });

        if (!resUser.ok) {
            throw new Error("Não foi possível carregar os dados do usuário. Faça login novamente.");
        }
        
        const usuario = await resUser.json(); // Este é o UsuarioResponseDTO

        // 4. Calcula o total (lógica mantida, pois estava correta)
        let total = 0;
        carrinho.forEach(item => {
            const valor = Number(item.valorUnitario || 0);
            const quant = Number(item.quantidade || 0);
            total += valor * quant;
        });
        // ---------------- [FIM DAS MODIFICAÇÕES] ----------------

        // Montagem da página (idêntica ao original)
        main.empty();
        let container = $('<div>').addClass('container');

        container.append(
            $('<h1>').addClass('text-center').text('Confirmar Dados'),
            formatarSecaoValores(total), // Esta função agora recebe o 'total' calculado
            formatarSecaoInformacoes(usuario), // Recebe o DTO do usuário
            formatarBotaoPagamento()
        );

        main.append(container);
        $('body').append(formatarModalConfirmarCompra());

        configurarTodasAsMascaras();

    } catch (error) {
        console.error(error);
        alert(error.message || "Erro ao carregar informações.");
        if (error.message.includes("usuário")) {
            window.location.href = 'login.html';
        }
    }
}

//-------------------------------------- Inicialização --------------------------------------
$(document).ready(() => {
    carregarConteudoMain();
});