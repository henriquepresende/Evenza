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
// === 3. NOVAS Funções de Setup (Filtros e URL) ===
// =============================================================

/**
 * Popula o <select> de categorias dinamicamente.
 * Os valores são baseados no Enum GeneroEvento do backend.
 */
function popularFiltros() {
  // Mapeia o valor do Enum para o texto amigável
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

  // Cria um <option> para cada gênero
  Object.entries(generos).forEach(([valorEnum, textoAmigavel]) => {
    const option = document.createElement('option');
    // O valor do <option> é minúsculo (ex: "festas_shows")
    // para bater com o dado que vem da API (via EventoService)
    option.value = valorEnum.toLowerCase(); 
    option.textContent = textoAmigavel;
    filtroCategoria.appendChild(option);
  });
}

/**
 * Lê o parâmetro 'genero' da URL e o seleciona no dropdown.
 */
function lerParametroURL() {
  const urlParams = new URLSearchParams(window.location.search);
  const generoParam = urlParams.get('genero'); // ex: 'FESTAS_SHOWS'

  if (generoParam) {
    // Converte o parâmetro da URL (ex: 'FESTAS_SHOWS')
    // para o valor minúsculo usado no dropdown (ex: 'festas_shows')
    const valorFiltro = generoParam.toLowerCase();
    
    // Verifica se essa opção existe no select
    if (filtroCategoria.querySelector(`option[value="${valorFiltro}"]`)) {
      filtroCategoria.value = valorFiltro;
    } else {
      console.warn(`Valor de gênero "${generoParam}" da URL não é um filtro válido.`);
    }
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
    
    // O backend envia um LocalDateTime (ex: 2025-11-20T20:00:00)
    // O JS do seu amigo já formatava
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
// Esta função do seu amigo já estava correta e pronta!
function atualizarFiltros() {
  const texto = inputPesquisaHeader.value.toLowerCase();
  const categoria = filtroCategoria.value; // ex: "festas_shows"
  const data = filtroData.value; 
  const preco = filtroPreco.value; // ex: "gratis"

  const eventosFiltrados = todosEventos.filter(evento => {
    // O 'evento.categoria' (ex: "festas_shows") vem do map na carga inicial
    const filtroCategoriaOk = !categoria || evento.categoria === categoria;
    
    // O 'evento.preco' (ex: "gratis") vem do map na carga inicial
    const filtroPrecoOk = !preco || evento.preco === preco;
    
    const filtroTextoOk = !texto || evento.title.toLowerCase().includes(texto);
    
    const dataEvento = evento.date.split('T')[0]; // Pega só 'AAAA-MM-DD'
    const filtroDataOk = !data || dataEvento === data;

    // Retorna true APENAS se todos os filtros baterem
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
  
  // 1. Popula os dropdowns ANTES de tudo
  popularFiltros(); 
  
  // 2. Lê o parâmetro da URL e pré-seleciona o filtro
  lerParametroURL(); 

  // 3. Busca os dados da API
  try {
    const response = await fetch(`${API_URL}/eventos/all`); //
    if (!response.ok) {
      throw new Error(`Falha ao buscar eventos: ${response.statusText}`);
    }
    const eventosDoBackend = await response.json(); 

    // O map do seu amigo estava quase perfeito.
    // O backend já envia 'categoria' em minúsculo
    todosEventos = eventosDoBackend.map(evento => {
      let imageUrl = evento.bannerEvent;
      if (imageUrl && !imageUrl.startsWith('data:image')) {
         imageUrl = `data:image/jpeg;base64,${evento.bannerEvent}`;
      }

      return {
        id: evento.idEvent,
        img: imageUrl,
        title: evento.nomeEvent,
        // O backend envia 'cidade' e 'uf'
        local: `${evento.cidade.toUpperCase()} – ${evento.uf.toUpperCase()}`,
        date: evento.inicioEvento, // O backend envia 'inicioEvento'
        categoria: evento.categoria, // CORREÇÃO: Já vem minúsculo do backend
        preco: evento.preco // O backend envia 'preco'
      };
    });

    // 4. Renderiza os eventos JÁ FILTRADOS
    // A função lerParametroURL() já setou o dropdown.
    // Esta função vai ler o dropdown e filtrar a 'todosEventos'
    atualizarFiltros();

  } catch (error) {
    console.error("Erro ao carregar eventos:", error);
    container.innerHTML = "<h4 class='text-center p-5 text-danger'>Não foi possível carregar os eventos. Tente novamente mais tarde.</h4>";
  }
});