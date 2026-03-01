const API_URL = 'http://localhost:8080';

// Executa quando a página carrega
document.addEventListener('DOMContentLoaded', () => {
  carregarMeusEventos();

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

/**
 * Busca os eventos do usuário logado e adiciona na tela
 */
async function carregarMeusEventos() {
  const token = sessionStorage.getItem('auth-token');
  if (!token) {
    console.error('Token não encontrado. Faça login primeiro.');
    return;
  }

  try {
    const response = await fetch(`${API_URL}/eventos/meus-eventos`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (!response.ok) {
      throw new Error('Falha ao buscar os eventos.');
    }

    const eventos = await response.json();
    preencherEventos(eventos);

  } catch (error) {
    console.error('Erro ao carregar eventos:', error);
    alert('Não foi possível carregar seus eventos. Tente novamente mais tarde.');
  }
}

/**
 * Preenche a lista de eventos na página
 * @param {Array} eventos - Lista de eventos do backend
 */
function preencherEventos(eventos) {
  const container = document.querySelector('.container')
  const eventosLista = document.querySelector('.eventos-lista');
  if (!eventosLista) return;

  eventosLista.innerHTML = ''; // Limpa os cards existentes

  eventos.forEach(evento => {
    const card = document.createElement('a');
    card.href = `sumarioExecutivo.html?id=${evento.idEvent}`;
    card.classList.add('evento-card');

    // Imagem do banner (fallback se não houver)
    const img = document.createElement('img');
    img.src = evento.bannerEvent || '../assets/img/ProjetoXCapa.jpg';
    img.alt = `Capa do Evento ${evento.nomeEvent}`;
    img.classList.add('evento-img');

    // Informações do evento
    const infoDiv = document.createElement('div');
    infoDiv.classList.add('evento-info');

    const nomeSpan = document.createElement('span');
    nomeSpan.classList.add('evento-nome');
    nomeSpan.textContent = evento.nomeEvent;

    const dataSpan = document.createElement('span');
    dataSpan.classList.add('evento-data');
    dataSpan.textContent = formatarData(evento.inicioEvento);

    infoDiv.appendChild(nomeSpan);
    infoDiv.appendChild(dataSpan);

    // Status
    const statusBola = document.createElement('span');
    statusBola.classList.add('status-bola');
    if (evento.statusADM === 'ATIVO') {
      statusBola.style.backgroundColor = 'green';
    } else if (evento.statusADM == 'EM_ANDAMENTO') {
      statusBola.style.backgroundColor = 'yellow';
    } else {
      statusBola.style.backgroundColor = 'red';
    }

    const divStatus = document.createElement('div');
    divStatus.className = 'divStatus';
    const statusTexto = document.createElement('span');
    statusTexto.classList.add('status-texto');
    statusTexto.textContent = evento.statusADM.charAt(0).toUpperCase() + evento.statusADM.slice(1).toLowerCase();

    divStatus.append(statusBola,statusTexto)
    // Monta o card
    card.appendChild(img);
    card.appendChild(infoDiv);
    card.appendChild(divStatus);

    eventosLista.appendChild(card);
  });

  // Adiciona o card de "Adicionar Evento" no final
  const addCard = document.createElement('a');
  addCard.href = 'criarNovoEvento.html';
  addCard.classList.add('adicionar-evento-card');
  addCard.innerHTML = `
    <div class="evento-adicionar">
      <i class="fa-solid fa-plus"></i>
      <span class="adicionar-evento">Adicionar Evento</span>
    </div>
  `;
  container.appendChild(addCard);
}

function formatarData(dataStr) {
  const data = new Date(dataStr);
  if (isNaN(data)) return '';

  const diasSemana = ['Domingo', 'Segunda-Feira', 'Terça-Feira', 'Quarta-Feira', 'Quinta-Feira', 'Sexta-Feira', 'Sábado'];
  const diaSemana = diasSemana[data.getDay()];

  const dia = String(data.getDate()).padStart(2, '0');
  const mes = String(data.getMonth() + 1).padStart(2, '0'); // Meses começam do 0
  const ano = data.getFullYear();

  return `${diaSemana} ${dia}/${mes}/${ano}`;
}
