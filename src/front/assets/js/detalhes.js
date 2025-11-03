const API_URL = 'http://localhost:8080'

document.addEventListener("DOMContentLoaded", async () => {
  verificarEstadoLogin()

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  if (!id) {
    alert("Evento não encontrado!");
    return;
  }

  try {
    const response = await fetch(`${API_URL}/eventos/${id}`);
    if (!response.ok) throw new Error("Erro ao buscar o evento");

    const evento = await response.json(); // Este é o seu EventoResponseDTO

    document.getElementById("nomeEvento").textContent = evento.nomeEvent || '';
    document.getElementById("bannerEvento").src = evento.bannerEvent || '';
    document.getElementById("localizacaoEvento").textContent = evento.nomeLocalEvent || 'Local a definir';

    const descEl = document.getElementById("detalhesDoEvento");
    if (descEl) {
      descEl.innerHTML = evento.descricaoEvent || 'Sem descrição.';
    }

    if (evento.inicioEvento) {
      const dataHora = new Date(evento.inicioEvento);

      const formatadorData = new Intl.DateTimeFormat('pt-BR', {
        day: '2-digit', month: '2-digit', year: 'numeric'
      });
      const formatadorHora = new Intl.DateTimeFormat('pt-BR', {
        hour: '2-digit', minute: '2-digit'
      });
      const formatadorDiaSemana = new Intl.DateTimeFormat('pt-BR', {
        weekday: 'long'
      });
      
      const diaFormatado = formatadorDiaSemana.format(dataHora);

      document.getElementById("dataEvento").textContent = formatadorData.format(dataHora);
      document.getElementById("horaEvento").textContent = formatadorHora.format(dataHora) + 'h';
      
      const diaSemanaEl = document.getElementById("diaSemana");
      if(diaSemanaEl) {
         diaSemanaEl.textContent = diaFormatado.charAt(0).toUpperCase() + diaFormatado.slice(1);
      }
    }

    const valorIngressoEl = document.getElementById("valorIngresso");
    const tipoIngressoEl = document.getElementById("tipoIngresso");

    if (evento.listaIngressos && evento.listaIngressos.length > 0) {
      const primeiroIngresso = evento.listaIngressos[0];

      if (valorIngressoEl && primeiroIngresso.valorIngr !== undefined) {
        valorIngressoEl.textContent = `R$ ${primeiroIngresso.valorIngr.toFixed(2)}`;
      } else {
         valorIngressoEl.textContent = "Gratuito"; 
      }

      if (tipoIngressoEl) {
        tipoIngressoEl.textContent = primeiroIngresso.nomeIngr;
      }

    } else {
      if (valorIngressoEl) valorIngressoEl.textContent = "Gratuito";
      if (tipoIngressoEl) tipoIngressoEl.textContent = "Ingressos não disponíveis";
    }

  } catch (error) {
    console.error(error);
    alert("Erro ao carregar os dados do evento");
  }
});

async function verificarEstadoLogin() {
    const token = sessionStorage.getItem('auth-token');
    const userNavContainer = document.getElementById('user'); 

    if (!userNavContainer) return; 

    if (token) {
        // --- ESTADO LOGADO ---
        try {
            const response = await fetch(`${API_URL}/usuarios/me`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (!response.ok) {
                throw new Error('Token inválido');
            }
            
            const usuario = await response.json();
            
            const botaoUser = document.getElementById('botao-user');
            if (botaoUser) {
                const nomeCompleto = usuario.nomeCompleto;
                const partesNome = nomeCompleto.split(' ');
                const nomeExibicao = partesNome.slice(0, 2).join(' ');
                botaoUser.textContent = nomeExibicao;
            }
            userNavContainer.style.display = 'block'; 

        } catch (error) {
            console.error("Erro ao buscar usuário, tratando como deslogado:", error);
            sessionStorage.clear();
            mostrarBotaoLogin(userNavContainer);
        }
    } else {
        // --- ESTADO DESLOGADO ---
        mostrarBotaoLogin(userNavContainer);
    }
}

/**
 * Substitui o conteúdo do container de usuário pelo botão de Login.
 * @param {HTMLElement} container - O elemento <li> com id="user".
 */
function mostrarBotaoLogin(container) {
    container.innerHTML = ''; 

    const loginLink = document.createElement('a');
    loginLink.href = 'login.html'; // Caminho relativo para a página de login
    loginLink.textContent = 'Login';
    loginLink.className = 'btn'; 
    
    loginLink.style.width = '100%';
    loginLink.style.height = '100%';
    loginLink.style.borderRadius = '16px'; 
    loginLink.style.lineHeight = '1.5'; 

    container.appendChild(loginLink);
    container.style.display = 'block'; 
}
