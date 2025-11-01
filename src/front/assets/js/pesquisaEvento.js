// =============================================================
// === 1. DADOS MOCKADOS (Simulação do Backend) ===
// =============================================================
const mockEventos = [
  {
    id: 1,
    img: "../assets/img/Santa-Sexta.png",
    title: "SANTA SEXTA – OPEN BAR",
    local: "RIO DE JANEIRO – RIO DE JANEIRO, RJ",
    date: "2025-10-03T23:00:00",
    categoria: "musica",
    preco: "pago"
  },
  {
    id: 2,
    img: "../assets/img/dominguinho.jpg",
    title: "Dominguinho Bão",
    local: "BELO HORIZONTE – MINAS GERAIS, MG",
    date: "2025-10-05T12:00:00",
    categoria: "musica",
    preco: "gratis"
  },
  {
    id: 3,
    img: "../assets/img/foto-feira.jpg",
    title: "Feira de Gastronomia",
    local: "SÃO PAULO – SÃO PAULO, SP",
    date: "2025-10-11T10:00:00",
    categoria: "bar",
    preco: "gratis"
  },
  {
    id: 4,
    img: "../assets/img/Santa-Sexta.png",
    title: "SANTA SEXTA – Edição Especial",
    local: "RIO DE JANEIRO – RIO DE JANEIRO, RJ",
    date: "2025-10-10T23:00:00",
    categoria: "musica",
    preco: "pago"
  },
  {
    id: 5,
    img: "../assets/img/foto-show-rock.jpg",
    title: "Show de Rock na Praça",
    local: "BELO HORIZTE – MINAS GERAIS, MG",
    date: "2025-10-17T20:00:00",
    categoria: "musica",
    preco: "gratis"
  }
];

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
    container.innerHTML = "<p>Nenhum evento encontrado para estes filtros.</p>";
    return;
  }

  const [destaque, ...eventosRestantes] = eventos;

  // --- Cria o Card de Destaque ---
  const bigCard = document.createElement("div");
  bigCard.classList.add("card", "card-big");
  bigCard.innerHTML = `
    <h2>Destaque</h2>    
    <div class="card-image big-image">
      <img src="${destaque.img}" alt="${destaque.title}">
    </div>
  `;
  container.appendChild(bigCard);

  // --- Cria os Cards Restantes ---
  eventosRestantes.forEach(evento => {
    const card = document.createElement("div");
    card.classList.add("card");
    
    // Formata a data para ficar bonita
    const dataFormatada = new Date(evento.date).toLocaleDateString('pt-BR', { 
      weekday: 'short', 
      day: '2-digit', 
      month: 'short', 
      hour: '2-digit', 
      minute: '2-digit' 
    }).toUpperCase();

    card.innerHTML = `
      <div class="card-image">
        <img src="${evento.img}" alt="${evento.title}">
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
  const data = filtroData.value; // Formato AAAA-MM-DD
  const preco = filtroPreco.value;

  const eventosFiltrados = mockEventos.filter(evento => {
    const filtroTextoOk = !texto || evento.title.toLowerCase().includes(texto);
    const filtroCategoriaOk = !categoria || evento.categoria === categoria;
    const filtroPrecoOk = !preco || evento.preco === preco;
    
    const dataEvento = evento.date.split('T')[0];
    const filtroDataOk = !data || dataEvento === data;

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
    atualizarFiltros(); // Atualiza a lista principal se apagar a busca
    return;
  }

  const eventosSugeridos = mockEventos.filter(evento => 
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

// Fecha as sugestões se clicar fora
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
// === 7. Carga Inicial ===
// =============================================================
document.addEventListener("DOMContentLoaded", () => {
  renderEventos(mockEventos);
});