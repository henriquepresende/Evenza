const API_URL = 'http://localhost:8080'

// Variáveis globais para guardar os dados carregados
let ingressoAtual = null;
let eventoAtual = null;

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

    // --- Preenchimento dos dados do Evento ---
    document.getElementById("nomeEvento").textContent = eventoAtual.nomeEvent || '';
    const bannerEl = document.getElementById("bannerEvento");
    if (bannerEl) bannerEl.src = eventoAtual.bannerEvent || '../assets/img/banner-padrao.png';
    
    document.getElementById("localizacaoEvento").textContent = eventoAtual.nomeLocalEvent || 'Local a definir';
    const descEl = document.getElementById("detalhesDoEvento");
    if (descEl) descEl.innerHTML = eventoAtual.descricaoEvent || 'Sem descrição.';

    if (eventoAtual.inicioEvento) {
      const dataHora = new Date(eventoAtual.inicioEvento);
      document.getElementById("dataEvento").textContent = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(dataHora);
      document.getElementById("horaEvento").textContent = new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit' }).format(dataHora) + 'h';
      
      const diaSemanaEl = document.getElementById("diaSemana");
      if(diaSemanaEl) {
         const dia = new Intl.DateTimeFormat('pt-BR', { weekday: 'long' }).format(dataHora);
         diaSemanaEl.textContent = dia.charAt(0).toUpperCase() + dia.slice(1);
      }
    }

    // --- Configuração do Ingresso e Status ---
    const valorIngressoEl = document.getElementById("valorIngresso");
    const tipoIngressoEl = document.getElementById("tipoIngresso");
    const btnComprar = document.getElementById("btnComprar");
    const qtdInput = document.getElementById("qtdIngresso");

    if (eventoAtual.listaIngressos && eventoAtual.listaIngressos.length > 0) {
      // Usa o primeiro ingresso da lista como principal
      ingressoAtual = eventoAtual.listaIngressos[0]; 

      // Exibe Nome e Preço
      if (tipoIngressoEl) tipoIngressoEl.textContent = ingressoAtual.nomeIngr;
      if (valorIngressoEl) {
          valorIngressoEl.textContent = (ingressoAtual.valorIngr !== undefined && ingressoAtual.valorIngr > 0) 
            ? `R$ ${ingressoAtual.valorIngr.toFixed(2)}` 
            : "Gratuito";
      }

      // Lógica de Status conforme Enums do Backend
      switch (ingressoAtual.statusIngresso) {
          case 'DISPONIVEL':
              btnComprar.disabled = false;
              btnComprar.textContent = "Comprar Ingresso";
              if (qtdInput) qtdInput.disabled = false;
              break;
          case 'AGENDADO':
              btnComprar.disabled = true;
              btnComprar.textContent = "Vendas não iniciadas";
              if (qtdInput) qtdInput.disabled = true;
              break;
          case 'ESGOTADO':
              btnComprar.disabled = true;
              btnComprar.textContent = "Esgotado";
              btnComprar.classList.add('btn-secondary'); // Opcional: muda cor para cinza
              if (qtdInput) qtdInput.disabled = true;
              break;
          case 'ENCERRADO':
              btnComprar.disabled = true;
              btnComprar.textContent = "Vendas Encerradas";
              if (qtdInput) qtdInput.disabled = true;
              break;
          default:
              btnComprar.disabled = true;
              btnComprar.textContent = "Indisponível";
              if (qtdInput) qtdInput.disabled = true;
      }

    } else {
      // Caso não tenha nenhum ingresso cadastrado para o evento
      if (valorIngressoEl) valorIngressoEl.textContent = "-";
      if (tipoIngressoEl) tipoIngressoEl.textContent = "Sem ingressos";
      if (btnComprar) {
          btnComprar.disabled = true;
          btnComprar.textContent = "Indisponível";
      }
      if (qtdInput) qtdInput.disabled = true;
    }

  } catch (error) {
    console.error(error);
    alert("Erro ao carregar os dados do evento.");
  }

  // --- LISTENER DO BOTÃO COMPRAR ---
  const btnComprar = document.getElementById("btnComprar");
  if (btnComprar) {
      btnComprar.addEventListener("click", async () => {
          if (!ingressoAtual || btnComprar.disabled) return;

          const qtdInput = document.getElementById("qtdIngresso");
          const quantidade = parseInt(qtdInput.value) || 1;

          if (quantidade < 1) {
              alert("Selecione pelo menos 1 ingresso.");
              return;
          }

          btnComprar.disabled = true;
          btnComprar.textContent = "Verificando...";

          const disponivel = await verificarDisponibilidade(ingressoAtual.idIngr, quantidade);
          
          if (disponivel) {
              adicionarAoCarrinho(eventoAtual, ingressoAtual, quantidade);
              const modalCarrinho = new bootstrap.Modal(document.getElementById('modalCarrinho'));
              modalCarrinho.show();
          } else {
              alert("Desculpe, quantidade indisponível no momento.");
          }

          // Restaura o botão se ainda estiver disponível
          if (ingressoAtual.statusIngresso === 'DISPONIVEL') {
              btnComprar.disabled = false;
              btnComprar.textContent = "Comprar Ingresso";
          }
      });
  }
});

// --- FUNÇÕES AUXILIARES ---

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
        carrinho[index].quantidade += quantidade;
    } else {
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