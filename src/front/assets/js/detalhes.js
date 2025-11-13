const API_URL = 'http://localhost:8080'

// --- VARIÁVEIS GLOBAIS ---
let eventoAtual = null; // Guarda os dados do evento
let selecaoIngressos = {}; // Guarda a seleção (ex: { 101: 2, 102: 1 })

document.addEventListener("DOMContentLoaded", async () => {
  verificarEstadoLogin();

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  if (!id) {
    alert("Evento não encontrado!");
    return;
  }

  try {
    const response = await fetch(`${API_URL}/eventos/${id}`);
    if (!response.ok) throw new Error("Erro ao buscar o evento");

    eventoAtual = await response.json();

    // --- Preenchimento dos dados do Evento (Sem mudança) ---
    preencherDadosEvento(eventoAtual);

    // --- CORREÇÃO 1 AQUI ---
    // Trocado de 'eventoAtual.listaIngressos' para 'eventoAtual.ingressos'
    renderizarListaIngressos(eventoAtual.ingressos || []);

  } catch (error) {
    console.error(error);
    alert("Erro ao carregar os dados do evento.");
  }

  // --- NOVOS EVENT LISTENERS ---
  
  // 1. Listener para os botões +/- (Event Delegation)
  const containerIngressos = document.getElementById('lista-ingressos-container');
  if (containerIngressos) {
      containerIngressos.addEventListener('click', (e) => {
          const target = e.target;
          let idIngresso;

          if (target.classList.contains('btn-increase')) {
              idIngresso = target.dataset.id;
              atualizarSelecao(idIngresso, 1);
          }
          if (target.classList.contains('btn-decrease')) {
              idIngresso = target.dataset.id;
              atualizarSelecao(idIngresso, -1);
          }
      });
  }

  // 2. Listener para o Botão Principal de Comprar
  const btnComprar = document.getElementById("btnComprar");
  if (btnComprar) {
      btnComprar.addEventListener("click", finalizarSelecao);
  }
});

// --- FUNÇÕES DE PREENCHIMENTO ---

function preencherDadosEvento(evento) {
    document.getElementById("nomeEvento").textContent = evento.nomeEvent || '';
    const bannerEl = document.getElementById("bannerEvento");
    if (bannerEl) bannerEl.src = evento.bannerEvent || '../assets/img/banner-padrao.png';
    document.getElementById("localizacaoEvento").textContent = evento.nomeLocalEvent || 'Local a definir';
    const descEl = document.getElementById("detalhesDoEvento");
    if (descEl) descEl.innerHTML = evento.descricaoEvent || 'Sem descrição.';

    if (evento.inicioEvento) {
      const dataHora = new Date(evento.inicioEvento);
      document.getElementById("dataEvento").textContent = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(dataHora);
      document.getElementById("horaEvento").textContent = new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit' }).format(dataHora) + 'h';
      const diaSemanaEl = document.getElementById("diaSemana");
      if(diaSemanaEl) {
         const dia = new Intl.DateTimeFormat('pt-BR', { weekday: 'long' }).format(dataHora);
         diaSemanaEl.textContent = dia.charAt(0).toUpperCase() + dia.slice(1);
      }
    }
}

function renderizarListaIngressos(listaIngressos) {
    const container = document.getElementById('lista-ingressos-container');
    if (!container) return;

    container.innerHTML = ''; // Limpa o container

    if (listaIngressos.length === 0) {
        container.innerHTML = '<p>Nenhum ingresso disponível para este evento.</p>';
        return;
    }

    listaIngressos.forEach(ingresso => {
        // Inicializa a seleção para este ingresso como 0
        selecaoIngressos[ingresso.idIngr] = 0;

        const fimVendas = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(new Date(ingresso.fimIngresso));
        
        let actionHTML = '';
        let statusClass = '';

        // Define o HTML de Ação com base no Status
        switch (ingresso.statusIngresso) {
            case 'DISPONIVEL':
                statusClass = 'status-disponivel';
                actionHTML = `
                <div class="quantity-selector">
                  <button class="quantity-btn btn-decrease" data-id="${ingresso.idIngr}">-</button>
                  <span class="quantity-value" id="qtd-${ingresso.idIngr}">0</span>
                  <button class="quantity-btn btn-increase" data-id="${ingresso.idIngr}">+</button>
                </div>`;
                break;
            case 'ESGOTADO':
                statusClass = 'status-esgotado';
                actionHTML = '<span class="ticket-status-text">Esgotado</span>';
                break;
            case 'ENCERRADO':
                statusClass = 'status-encerrado';
                actionHTML = '<span class="ticket-status-text">Encerrado</span>';
                break;
            case 'AGENDADO':
                statusClass = 'status-agendado';
                actionHTML = '<span class="ticket-status-text">Vendas em breve</span>';
                break;
            default:
                actionHTML = '<span class="ticket-status-text">Indisponível</span>';
        }

        const ticketHTML = `
        <div class="ticket-item" data-status="${ingresso.statusIngresso}">
          <div class="ticket-info">
            <span class="ticket-name">${ingresso.nomeIngr}</span>
            <span class="ticket-price">R$ ${ingresso.valorIngr.toFixed(2)}</span>
            <span class="ticket-end-date">Vendas até ${fimVendas}</span>
          </div>
          <div class="ticket-action">
            ${actionHTML}
          </div>
        </div>
        `;
        container.insertAdjacentHTML('beforeend', ticketHTML);
    });
}

// --- FUNÇÕES DE AÇÃO E LÓGICA ---

function atualizarSelecao(idIngresso, delta) {
    if (!selecaoIngressos.hasOwnProperty(idIngresso)) return;

    let quantidadeAtual = selecaoIngressos[idIngresso];
    let novaQuantidade = quantidadeAtual + delta;

    if (novaQuantidade < 0) {
        novaQuantidade = 0; // Não pode ser negativo
    }

    selecaoIngressos[idIngresso] = novaQuantidade;
    
    // Atualiza o número na tela
    const qtdEl = document.getElementById(`qtd-${idIngresso}`);
    if (qtdEl) {
        qtdEl.textContent = novaQuantidade;
    }

    // Atualiza o estado do botão principal
    atualizarBotaoCompra();
}

function atualizarBotaoCompra() {
    const btnComprar = document.getElementById("btnComprar");
    let totalSelecionado = 0;
    
    // Soma a quantidade de todos os ingressos selecionados
    Object.values(selecaoIngressos).forEach(qtd => {
        totalSelecionado += qtd;
    });

    if (totalSelecionado > 0) {
        btnComprar.disabled = false;
        btnComprar.textContent = `Comprar Ingressos (${totalSelecionado})`;
    } else {
        btnComprar.disabled = true;
        btnComprar.textContent = "Selecione um Ingresso";
    }
}

async function finalizarSelecao() {
    const btnComprar = document.getElementById("btnComprar");
    btnComprar.disabled = true;
    btnComprar.textContent = "Verificando...";

    let itensParaVerificar = [];
    for (const idIngresso in selecaoIngressos) {
        const quantidade = selecaoIngressos[idIngresso];
        if (quantidade > 0) {
            itensParaVerificar.push({ idIngresso: idIngresso, quantidade: quantidade });
        }
    }

    if (itensParaVerificar.length === 0) {
        alert("Nenhum ingresso selecionado.");
        atualizarBotaoCompra();
        return;
    }

    // Etapa 1: Verificar a disponibilidade de TODOS os ingressos
    let todosDisponiveis = true;
    for (const item of itensParaVerificar) {
        const disponivel = await verificarDisponibilidade(item.idIngresso, item.quantidade);
        if (!disponivel) {
            // Encontra o nome do ingresso que falhou
            // --- CORREÇÃO 2 AQUI ---
            const ingressoInfo = eventoAtual.ingressos.find(ing => ing.idIngr == item.idIngresso);
            alert(`Quantidade indisponível para o ingresso: "${ingressoInfo.nomeIngr}"`);
            todosDisponiveis = false;
            break; // Para na primeira falha
        }
    }

    // Etapa 2: Se todos estiverem OK, adicionar ao carrinho
    if (todosDisponiveis) {
        for (const item of itensParaVerificar) {
            // Encontra o objeto completo do ingresso
            // --- CORREÇÃO 3 AQUI ---
            const ingressoInfo = eventoAtual.ingressos.find(ing => ing.idIngr == item.idIngresso);
            
            // Adiciona ao carrinho do sessionStorage
            adicionarAoCarrinho(eventoAtual, ingressoInfo, item.quantidade);
        }
        
        // Mostra o modal de sucesso
        const modalCarrinho = new bootstrap.Modal(document.getElementById('modalCarrinho'));
        modalCarrinho.show();
    }
    
    // Restaura o botão
    atualizarBotaoCompra();
}

async function verificarDisponibilidade(idIngresso, quantidade) {
    try {
        const token = sessionStorage.getItem('auth-token');
        const response = await fetch(`${API_URL}/ingressos/disponibilidade`, {
            method: 'POST', 
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                idIngresso: idIngresso,
                quantidadeSolicitada: quantidade
            })
        });
        return response.ok;
    } catch (error) {
        console.error("Erro na verificação:", error);
        return false;
    }
}

function adicionarAoCarrinho(evento, ingresso, quantidade) {
    let carrinho = JSON.parse(sessionStorage.getItem('carrinho')) || [];
    const index = carrinho.findIndex(item => item.idIngresso === ingresso.idIngr);
    
    if (index !== -1) {
        // Se já existe, SOMA a nova quantidade
        carrinho[index].quantidade += quantidade;
    } else {
        // Se não existe, adiciona novo item
        carrinho.push({
            idEvento: evento.idEvent,
            nomeEvento: evento.nomeEvent,
            imagemEvento: evento.bannerEvent,
            idIngresso: ingresso.idIngr,
            nomeIngresso: ingresso.nomeIngr,
            valorUnitario: ingresso.valorIngr,
            quantidade: quantidade
        });
    }
    sessionStorage.setItem('carrinho', JSON.stringify(carrinho));
}

// --- FUNÇÃO DE LOGIN (Sem mudança) ---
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
        } catch (e) { console.error(e); }
    }
    sessionStorage.removeItem('auth-token');
    userNavContainer.innerHTML = '<a href="login.html" class="btn" style="width:100%;height:100%;border-radius:16px;line-height:1.5;">Login</a>';
    userNavContainer.style.display = 'block';
}