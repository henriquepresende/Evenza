const API_URL = 'http://localhost:8080';

document.addEventListener("DOMContentLoaded", () => {
    verificarEstadoLogin();
    renderizarCarrinho();

    const btnFinalizar = document.querySelector(".btn-finalize-purchase");
    if (btnFinalizar) {
        btnFinalizar.addEventListener("click", finalizarCompra); // <- Corrigido
    }
    
    const btnContinuar = document.querySelector(".btn-continue-shopping");
    if (btnContinuar) {
        btnContinuar.addEventListener("click", () => window.location.href = '../index.html');
    }
});

function renderizarCarrinho() {
    const carrinho = JSON.parse(sessionStorage.getItem('carrinho')) || [];
    const container = document.querySelector('.cart-items-list');
    const subtotalEl = document.querySelector('.subtotal-value');

    if (!container) return;
    container.innerHTML = '';

    if (carrinho.length === 0) {
        container.innerHTML = '<div class="alert alert-info">Seu carrinho está vazio.</div>';
        if (subtotalEl) subtotalEl.textContent = 'R$ 0,00';
        
        // Desabilita o botão se o carrinho estiver vazio
        const btnFinalizar = document.querySelector(".btn-finalize-purchase");
        if (btnFinalizar) {
            btnFinalizar.disabled = true;
        }
        return;
    }

    let total = 0;
    carrinho.forEach((item, index) => {
        total += (item.valorUnitario * item.quantidade);
        
        const html = `
            <div class="cart-item" data-index="${index}">
                <img class="item-image" src="${item.imagemEvento || '../assets/img/padrao.png'}" alt="Imagem do evento">
                <div class="item-details">
                    <div class="item-info-main">
                        <div class="item-info-text">
                            <h3 class="item-title">${item.nomeEvento}</h3>
                            <span class="item-status">${item.nomeIngresso}</span>
                        </div>
                        <p class="item-price">R$ ${item.valorUnitario.toFixed(2)}</p>
                    </div>
                    <div class="item-actions">
                        <div class="quantity-selector">
                            <button class="quantity-btn btn-decrease">-</button>
                            <span class="quantity-value">${item.quantidade}</span>
                            <button class="quantity-btn btn-increase">+</button>
                        </div>
                        <div class="action-links">
                            <a href="#" class="btn-remove text-danger">Excluir</a>
                        </div>
                    </div>
                </div>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', html);
    });

    if (subtotalEl) subtotalEl.textContent = `R$ ${total.toFixed(2)}`;
    adicionarEventosBotoes();
}

function adicionarEventosBotoes() {
    document.querySelectorAll('.btn-increase').forEach(btn => {
        btn.addEventListener('click', (e) => alterarQuantidade(e, 1));
    });
    document.querySelectorAll('.btn-decrease').forEach(btn => {
        btn.addEventListener('click', (e) => alterarQuantidade(e, -1));
    });
    document.querySelectorAll('.btn-remove').forEach(btn => {
        btn.addEventListener('click', removerItem);
    });
}

function alterarQuantidade(e, delta) {
    const index = e.target.closest('.cart-item').dataset.index;
    let carrinho = JSON.parse(sessionStorage.getItem('carrinho')) || [];
    
    carrinho[index].quantidade += delta;
    if (carrinho[index].quantidade < 1) carrinho[index].quantidade = 1;
    
    sessionStorage.setItem('carrinho', JSON.stringify(carrinho));
    renderizarCarrinho();
}

function removerItem(e) {
    e.preventDefault();
    if(!confirm("Deseja realmente remover este item?")) return;

    const index = e.target.closest('.cart-item').dataset.index;
    let carrinho = JSON.parse(sessionStorage.getItem('carrinho')) || [];
    
    carrinho.splice(index, 1);
    sessionStorage.setItem('carrinho', JSON.stringify(carrinho));
    renderizarCarrinho();
}

async function finalizarCompra() {
    // 1. Verifica se o carrinho não está vazio
    const carrinho = JSON.parse(sessionStorage.getItem('carrinho')) || [];
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio.");
        return;
    }

    // 2. Verifica se o usuário está logado
    const token = sessionStorage.getItem('auth-token');
    if (!token) {
        alert("Você precisa fazer login para continuar a compra.");
        // Salva o carrinho e redireciona para o login
        window.location.href = 'login.html'; 
        return;
    }

    // 3. Se estiver tudo certo, redireciona para a tela de confirmação
    window.location.href = 'confirmarDadosCompra.html';
}
// ----------------- [ FIM DA MODIFICAÇÃO ] -----------------


// Reaproveitando a mesma função de verificação de login
async function verificarEstadoLogin() {
    const token = sessionStorage.getItem('auth-token');
    const userNavContainer = document.querySelector('.login-area');
    if (!userNavContainer) return;

    if (token) {
        try {
            const response = await fetch(`${API_URL}/usuarios/me`, {
                 headers: { 'Authorization': `Bearer ${token}` }
            });
            if (response.ok) {
                const usuario = await response.json();
                // Atualiza a 'login-area' para mostrar o nome do usuário
                userNavContainer.innerHTML = `
                    <h1>${usuario.nomeCompleto.split(' ')[0]}</h1>
                    <i class="fa-solid fa-circle-user"></i>
                    `;
                return;
            }
        } catch (e) {}
    }
    // Se não houver token ou falhar, mantém o link de Login
    sessionStorage.removeItem('auth-token');
    userNavContainer.innerHTML = `
        <h1><a href="login.html" style="text-decoration:none; color:inherit;">Login</a></h1>
        <a href="login.html" style="text-decoration:none; color:inherit;">
            <i class="fa-solid fa-circle-user"></i>
        </a>
    `;
}