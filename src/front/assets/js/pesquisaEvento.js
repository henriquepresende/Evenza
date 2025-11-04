
// === 1. Configurações e Variáveis Globais ==
const API_URL = 'http://localhost:8080';
let todosEventos = []; 

// === 2. Seletores de Elementos (DOM) ==
const container = document.getElementById("cards-container");
const inputPesquisaHeader = document.getElementById("autocomplete-input");
const suggestionsContainer = document.getElementById("search-suggestions");
const filtroCategoria = document.getElementById("filtro-categoria");
const filtroData = document.getElementById("filtro-data");
const filtroPreco = document.getElementById("filtro-preco");

// === 3. Funções de Setup (Filtros e URL) ==
function popularFiltros() {
  const generos = {
    "FESTAS_SHOWS": "Festas e Shows",
    "CURSOS": "Cursos",
    "STAND_UP": "Stand-up",
    "TEATRO": "Teatro",
    "ESPORTES": "Esportes",
    "PASSEIOS": "Passeios",
    "DESCONTOS": "Descontos",
    "PALESTRAS": "Palestras",
    "ONLINE": "Online",
    "GASTRONOMIA": "Gastronomia"
  };

  Object.entries(generos).forEach(([valorEnum, textoAmigavel]) => {
    const option = document.createElement('option');
    option.value = valorEnum.toLowerCase(); 
    option.textContent = textoAmigavel;
    filtroCategoria.appendChild(option);
  });
}

function lerParametroURLGenero() {
  const urlParams = new URLSearchParams(window.location.search);
  const generoParam = urlParams.get('genero'); 

  if (generoParam) {
    const valorFiltro = generoParam.toLowerCase();
    
    if (filtroCategoria.querySelector(`option[value="${valorFiltro}"]`)) {
      filtroCategoria.value = valorFiltro;
    } else {
      console.warn(`Valor de gênero "${generoParam}" da URL não é um filtro válido.`);
    }
  }
}

function lerParametroURLBusca() {
    const urlParams = new URLSearchParams(window.location.search);
    const buscaParam = urlParams.get('busca'); 

    if (buscaParam) {
        inputPesquisaHeader.value = decodeURIComponent(buscaParam);
    }
}

// === 4. Função de Renderização (MODIFICADA) ==
function renderEventos(eventos) {
  container.innerHTML = "";

  if (eventos.length === 0) {
    container.innerHTML = "<h4 class='text-center p-5'>Nenhum evento encontrado para estes filtros.</h4>";
    return;
  }

  const [destaque, ...eventosRestantes] = eventos;

  if(destaque) {
    const linkDestaque = document.createElement("a");
    linkDestaque.href = `detalhes.html?id=${destaque.id}`; 
    linkDestaque.classList.add("card", "card-big");
    linkDestaque.style.textDecoration = 'none';

    linkDestaque.innerHTML = `
      <h2>Destaque</h2>    
      <div class="card-image big-image">
        <img src="${destaque.img}" alt="${destaque.title}" onerror="this.onerror=null; this.src='../assets/img/placeholder.png';">
      </div>
    `;
    container.appendChild(linkDestaque);
  }

  eventosRestantes.forEach(evento => {
    const linkCard = document.createElement("a");
    linkCard.href = `detalhes.html?id=${evento.id}`; 
    linkCard.classList.add("card");
    linkCard.style.textDecoration = 'none';

    const dataFormatada = new Date(evento.date).toLocaleDateString('pt-BR', { 
      weekday: 'short', 
      day: '2-digit', 
      month: 'short', 
      hour: '2-digit', 
      minute: '2-digit' 
    }).toUpperCase();

    linkCard.innerHTML = `
      <div class="card-image">
        <img src="${evento.img}" alt="${evento.title}" onerror="this.onerror=null; this.src='../assets/img/placeholder.png';">
      </div>
      <div class="card-text">
        <h3>${evento.title}</h3>
        <p class="local">${evento.local}</p>
        <p class="date">${dataFormatada}</p>
      </div>
    `;
    container.appendChild(linkCard);
  });
}

// === 5. Função Central de Filtragem ==
function atualizarFiltros() {
  const texto = inputPesquisaHeader.value.toLowerCase();
  const categoria = filtroCategoria.value; 
  const data = filtroData.value; 
  const preco = filtroPreco.value; 

  const eventosFiltrados = todosEventos.filter(evento => {
    const filtroCategoriaOk = !categoria || evento.categoria === categoria;
    const filtroPrecoOk = !preco || evento.preco === preco;
    const filtroTextoOk = !texto || evento.title.toLowerCase().includes(texto);
    
    const dataEvento = evento.date.split('T')[0];
    const filtroDataOk = !data || dataEvento === data;

    return filtroTextoOk && filtroCategoriaOk && filtroPrecoOk && filtroDataOk;
  });

  renderEventos(eventosFiltrados);
}

// === 6. Lógica da Barra de Pesquisa ==
inputPesquisaHeader.addEventListener("input", () => {
  const termoBusca = inputPesquisaHeader.value.trim().toLowerCase();
  suggestionsContainer.innerHTML = ""; 

  if (termoBusca === "") {
    suggestionsContainer.style.display = "none";
    atualizarFiltros(); 
    return;
  }

  const eventosSugeridos = todosEventos.filter(evento => 
    evento.title.toLowerCase().includes(termoBusca)
  );

  if (eventosSugeridos.length === 0) {
    suggestionsContainer.style.display = "none";
    return;
  }

  suggestionsContainer.style.display = "block";
  eventosSugeridos.forEach(eventoEncontrado => {
    const item = document.createElement("a");
    item.classList.add("list-group-item", "list-group-item-action");
    item.textContent = eventoEncontrado.title;

    item.addEventListener("click", (e) => {
      e.preventDefault(); 
      inputPesquisaHeader.value = eventoEncontrado.title;
      suggestionsContainer.style.display = "none";
      atualizarFiltros();
    });
    suggestionsContainer.appendChild(item);
  });
});

document.addEventListener("click", (e) => {
  if (!e.target.closest('.search-wrapper')) {
    suggestionsContainer.style.display = "none";
  }
});

// === 7. Conectar Eventos (Event Listeners) ==
filtroCategoria.addEventListener("change", atualizarFiltros);
filtroData.addEventListener("change", atualizarFiltros);
filtroPreco.addEventListener("change", atualizarFiltros);

// === 8. Carga Inicial (API) ==
document.addEventListener("DOMContentLoaded", async () => {
  
<<<<<<< HEAD
=======
  verificarEstadoLogin();

  // 1. Popula os dropdowns ANTES de tudo
>>>>>>> 5f0dc2658cd1c033455b27fc495939101a0f81cc
  popularFiltros(); 
  lerParametroURLGenero(); 
  lerParametroURLBusca(); 

  try {
    const response = await fetch(`${API_URL}/eventos/all`);
    if (!response.ok) {
      throw new Error(`Falha ao buscar eventos: ${response.statusText}`);
    }
    const eventosDoBackend = await response.json(); 

    todosEventos = eventosDoBackend.map(evento => {
      let imageUrl = evento.bannerEvent;
      if (imageUrl && !imageUrl.startsWith('data:image')) {
         imageUrl = `data:image/jpeg;base64,${evento.bannerEvent}`;
      }

      return {
        id: evento.idEvent,
        img: imageUrl,
        title: evento.nomeEvent,
        local: `${evento.cidade.toUpperCase()} – ${evento.uf.toUpperCase()}`,
        date: evento.inicioEvento,
        categoria: evento.categoria,
        preco: evento.preco
      };
    });

    atualizarFiltros();

  } catch (error) {
    console.error("Erro ao carregar eventos:", error);
    container.innerHTML = "<h4 class='text-center p-5 text-danger'>Não foi possível carregar os eventos. Tente novamente mais tarde.</h4>";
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