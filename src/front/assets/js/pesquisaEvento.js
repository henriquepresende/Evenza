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
// === 3. Função de Renderização ===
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
// === 4. Função Central de Filtragem ===
// =============================================================
function atualizarFiltros() {
  const texto = inputPesquisaHeader.value.toLowerCase();
  const categoria = filtroCategoria.value;
  const data = filtroData.value; 
  const preco = filtroPreco.value;

  const eventosFiltrados = todosEventos.filter(evento => {
    const filtroTextoOk = !texto || evento.title.toLowerCase().includes(texto);
    
    // Filtros de Categoria e Preço AGORA FUNCIONAM
    const filtroCategoriaOk = !categoria || evento.categoria === categoria;
    const filtroPrecoOk = !preco || evento.preco === preco;
    
    const dataEvento = evento.date.split('T')[0];
    const filtroDataOk = !data || dataEvento === data;

    // Retorna true APENAS se todos os filtros baterem
    return filtroTextoOk && filtroCategoriaOk && filtroPrecoOk && filtroDataOk;
  });

  renderEventos(eventosFiltrados);
}

// =============================================================
// === 5. Lógica da Barra de Pesquisa (com Sugestões) ===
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
// === 6. Conectar Eventos (Event Listeners) ===
// =============================================================
filtroCategoria.addEventListener("change", atualizarFiltros);
filtroData.addEventListener("change", atualizarFiltros);
filtroPreco.addEventListener("change", atualizarFiltros);

// =============================================================
// === 7. Carga Inicial (API) ===
// =============================================================
document.addEventListener("DOMContentLoaded", async () => {
  try {
    const response = await fetch(`${API_URL}/eventos/all`);
    if (!response.ok) {
      throw new Error(`Falha ao buscar eventos: ${response.statusText}`);
    }
    const eventosDoBackend = await response.json(); 

    // FAZ O "DE-PARA" COMPLETO
    todosEventos = eventosDoBackend.map(evento => {
      let imageUrl = evento.bannerEvent;
      if (imageUrl && !imageUrl.startsWith('data:image')) {
         imageUrl = `data:image/jpeg;base64,${evento.bannerEvent}`;
      }

      return {
        id: evento.idEvent, // O ID que você confirmou
        img: imageUrl,
        title: evento.nomeEvent,
        local: `${evento.cidade.toUpperCase()} – ${evento.uf.toUpperCase()}`,
        date: evento.inicioEvento,
        categoria: evento.categoria.toLowerCase(), // O campo novo
        preco: evento.preco // O campo novo
      };
    });

    renderEventos(todosEventos);

  } catch (error) {
    console.error("Erro ao carregar eventos:", error);
    container.innerHTML = "<h4 class='text-center p-5 text-danger'>Não foi possível carregar os eventos. Tente novamente mais tarde.</h4>";
  }
});