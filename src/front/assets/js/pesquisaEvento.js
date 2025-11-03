// =============================================================
// === 1. Configurações e Variáveis Globais ===
// =============================================================
const API_URL = 'http://localhost:8080';
let todosEventos = []; 

// =============================================================
// === 2. Seletores de Elementos (DOM) ===
// =============================================================
const container = document.getElementById("cards-container");
const inputPesquisaHeader = document.getElementById("autocomplete-input");
const suggestionsContainer = document.getElementById("search-suggestions");
const filtroCategoria = document.getElementById("filtro-categoria");
const filtroData = document.getElementById("filtro-data");
const filtroPreco = document.getElementById("filtro-preco");

// =============================================================
// === 3. Funções de Setup (Filtros e URL) ===
// =============================================================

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

/**
 * Lê o parâmetro 'genero' da URL e o seleciona no dropdown.
 */
function lerParametroURLGenero() {
  const urlParams = new URLSearchParams(window.location.search);
  const generoParam = urlParams.get('genero'); // ex: 'FESTAS_SHOWS'

  if (generoParam) {
    const valorFiltro = generoParam.toLowerCase();
    
    if (filtroCategoria.querySelector(`option[value="${valorFiltro}"]`)) {
      filtroCategoria.value = valorFiltro;
    } else {
      console.warn(`Valor de gênero "${generoParam}" da URL não é um filtro válido.`);
    }
  }
}

/**
 * --- NOVA FUNÇÃO ---
 * Lê o parâmetro 'busca' da URL e o preenche no campo de pesquisa.
 */
function lerParametroURLBusca() {
    const urlParams = new URLSearchParams(window.location.search);
    const buscaParam = urlParams.get('busca'); // ex: 'PALESTRA'

    if (buscaParam) {
        // 1. Decodifica o termo da URL (ex: "S%C3%A3o%20Paulo" vira "São Paulo")
        // 2. Coloca o texto no campo de busca da página
        inputPesquisaHeader.value = decodeURIComponent(buscaParam);
    }
}

// =============================================================
// === 4. Função de Renderização (Sem alterações) ===
// =============================================================
function renderEventos(eventos) {
  container.innerHTML = "";

  if (eventos.length === 0) {
    container.innerHTML = "<h4 class='text-center p-5'>Nenhum evento encontrado para estes filtros.</h4>";
    return;
  }

  const [destaque, ...eventosRestantes] = eventos;

  if(destaque) {
    const bigCard = document.createElement("div");
    bigCard.classList.add("card", "card-big");
    bigCard.innerHTML = `
      <h2>Destaque</h2>    
      <div class="card-image big-image">
        <img src="${destaque.img}" alt="${destaque.title}" onerror="this.onerror=null; this.src='../assets/img/placeholder.png';">
      </div>
    `;
    container.appendChild(bigCard);
  }

  eventosRestantes.forEach(evento => {
    const card = document.createElement("div");
    card.classList.add("card");
    
    const dataFormatada = new Date(evento.date).toLocaleDateString('pt-BR', { 
      weekday: 'short', 
      day: '2-digit', 
      month: 'short', 
      hour: '2-digit', 
      minute: '2-digit' 
    }).toUpperCase();

    card.innerHTML = `
      <div class="card-image">
        <img src="${evento.img}" alt="${evento.title}" onerror="this.onerror=null; this.src='../assets/img/placeholder.png';">
      </div>
      <div class="card-text">
        <h3>${evento.title}</h3>
        <p class="local">${evento.local}</p>
        <p class="date">${dataFormatada}</p>
      </div>
    `;
    container.appendChild(card);
  });
}

// =============================================================
// === 5. Função Central de Filtragem (Sem alterações) ===
// =============================================================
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

// =============================================================
// === 6. Lógica da Barra de Pesquisa (Sem alterações) ===
// =============================================================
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

// =============================================================
// === 7. Conectar Eventos (Event Listeners) (Sem alterações) ===
// =============================================================
filtroCategoria.addEventListener("change", atualizarFiltros);
filtroData.addEventListener("change", atualizarFiltros);
filtroPreco.addEventListener("change", atualizarFiltros);

// =============================================================
// === 8. Carga Inicial (API) (MODIFICADA) ===
// =============================================================
document.addEventListener("DOMContentLoaded", async () => {
  
  verificarEstadoLogin();

  // 1. Popula os dropdowns ANTES de tudo
  popularFiltros(); 
  
  // 2. Lê os parâmetros da URL
  lerParametroURLGenero(); 
  lerParametroURLBusca(); // <-- CHAMADA DA NOVA FUNÇÃO

  // 3. Busca os dados da API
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

    // 4. Renderiza os eventos JÁ FILTRADOS
    // A função lerParametroURLBusca() já preencheu o campo de texto.
    // A função atualizarFiltros() vai ler esse campo e filtrar.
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