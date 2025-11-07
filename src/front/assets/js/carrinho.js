const API_URL = 'http://localhost:8080';

document.addEventListener("DOMContentLoaded", () => {
    verificarEstadoLogin();
    renderizarCarrinho();

    const btnFinalizar = document.querySelector(".btn-finalize-purchase");
    if (btnFinalizar) {
        btnFinalizar.addEventListener("click", finalizarCompra);
    }
    
    // Botão de continuar comprando volta para a home ou lista de eventos
    const btnContinuar = document.querySelector(".btn-continue-shopping");
    if (btnContinuar) {
        btnContinuar.addEventListener("click", () => window.location.href = 'index.html');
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
    if (carrinho[index].quantidade < 1) carrinho[index].quantidade = 1; // Mínimo de 1
    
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
    const carrinho = JSON.parse(sessionStorage.getItem('carrinho')) || [];
    if (carrinho.length === 0) {
        alert("Carrinho vazio.");
        return;
    }

    const token = sessionStorage.getItem('auth-token');
    if (!token) {
        alert("Faça login para finalizar a compra.");
        window.location.href = 'login.html';
        return;
    }

    // Monta o payload exatamente como RealizarCompraDTO espera
    let totalCompra = 0;
    const itemsCompra = carrinho.map(item => {
        totalCompra += item.valorUnitario * item.quantidade;
        return {
            idIngresso: item.idIngresso,
            quantidadeSolicitada: item.quantidade,
            valorUni: item.valorUnitario
        };
    });

    const payload = {
        itemsCompra: itemsCompra,
        totalCompra: totalCompra
    };

    const btnFinalizar = document.querySelector(".btn-finalize-purchase");
    btnFinalizar.disabled = true;
    btnFinalizar.textContent = "Processando...";

    try {
        const response = await fetch(`${API_URL}/carrinho/comprar`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(payload)
        });

        if (response.ok) {
            alert("Compra realizada com sucesso! Aproveite seu evento.");
            sessionStorage.removeItem('carrinho');
            window.location.href = 'index.html'; // Ou meus-ingressos.html
        } else {
            const erroTxt = await response.text();
            alert(`Erro ao finalizar: ${erroTxt}`);
        }
    } catch (error) {
        console.error(error);
        alert("Erro de conexão com o servidor.");
    } finally {
        btnFinalizar.disabled = false;
        btnFinalizar.textContent = "Finalizar Compra";
    }
}

// Reaproveitando a mesma função de verificação de login
async function verificarEstadoLogin() {
    const token = sessionStorage.getItem('auth-token');
    const userNavContainer = document.getElementById('user');
    if (!userNavContainer) return;

    if (token) {
        try {
            const response = await fetch(`${API_URL}/usuarios/me`, {
                 headers: { 'Authorization': `Bearer ${token}` }
            });
            if (response.ok) {
                const usuario = await response.json();
                const botaoUser = document.getElementById('botao-user');
                if (botaoUser) botaoUser.textContent = usuario.nomeCompleto.split(' ').slice(0, 2).join(' ');
                userNavContainer.style.display = 'block';
                return;
            }
        } catch (e) {}
    }
    sessionStorage.removeItem('auth-token');
    userNavContainer.innerHTML = '<a href="login.html" class="btn" style="width:100%;height:100%;border-radius:16px;line-height:1.5;">Login</a>';
    userNavContainer.style.display = 'block';
}