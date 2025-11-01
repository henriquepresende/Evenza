// Dados "mockados" para simular o backend
const mockEventos = [
  {
    id: 1,
    nome: "Dominguinho Bão",
    posicao: { lat: -19.9191, lng: -43.9386 },
    imageUrl: "../assets/img/dominguinho.jpg",
    paginaUrl: "detalhes-evento-1.html"
  },
  {
    id: 2,
    nome: "Show de Rock na Praça",
    posicao: { lat: -19.9245, lng: -43.9352 },
    imageUrl: "../assets/img/foto-show-rock.jpg",
    paginaUrl: "detalhes-evento-2.html"
  },
    {
    id: 3,
    nome: "Feira de Gastronomia",
    posicao: { lat: -19.9320, lng: -43.9390 },
    imageUrl: "../assets/img/foto-feira.jpg",
    paginaUrl: "detalhes-evento-3.html"
  }
];


function initMap() {

  const posicaoInicial = { lat: -19.9191, lng: -43.9386 };

  // 1. Cria o mapa
  const map = new google.maps.Map(document.getElementById("map"), {
    center: posicaoInicial,
    zoom: 13,
    mapTypeControl: false,
    streetViewControl: false,
  });

  // 2. Cria uma ÚNICA InfoWindow para ser reutilizada
  const infoWindow = new google.maps.InfoWindow();

  // 3. Faz um loop nos seus eventos mockados e cria um marcador para cada um
  mockEventos.forEach(evento => {
    createCustomMarker(map, evento, infoWindow);
  });


  // =============================================================
  // === NOVA FUNÇÃO: PESQUISA COM LISTA DE SUGESTÕES ===
  // (Substitui o código de "keyup" + "Enter")
  // =============================================================

  const input = document.getElementById("autocomplete-input");
  const suggestionsContainer = document.getElementById("search-suggestions");

  // Ouve o evento 'input' (dispara a cada tecla digitada)
  input.addEventListener("input", () => {
    const termoBusca = input.value.trim().toLowerCase();
    
    // Limpa sugestões antigas
    suggestionsContainer.innerHTML = ""; 

    if (termoBusca === "") {
      suggestionsContainer.style.display = "none";
      return;
    }

    // Filtra os eventos que batem com a busca
    const eventosFiltrados = mockEventos.filter(evento => 
      evento.nome.toLowerCase().includes(termoBusca)
    );

    if (eventosFiltrados.length === 0) {
      suggestionsContainer.style.display = "none";
      return;
    }

    // Mostra o container e cria os itens da lista
    suggestionsContainer.style.display = "block";

    eventosFiltrados.forEach(eventoEncontrado => {
      // Usa as classes do Bootstrap que você já tem
      const item = document.createElement("a");
      item.classList.add("list-group-item", "list-group-item-action");
      item.textContent = eventoEncontrado.nome;

      // Adiciona o clique NA SUGESTÃO
      item.addEventListener("click", (e) => {
        e.preventDefault(); // Impede o link de navegar

        // 1. Põe o nome na barra e esconde a lista
        input.value = eventoEncontrado.nome;
        suggestionsContainer.style.display = "none";

        // 2. Centraliza o mapa e abre o popup
        map.setCenter(eventoEncontrado.posicao);
        map.setZoom(17); // Zoom mais próximo
        
        // Cria o HTML do popup (igual ao do createCustomMarker)
        const contentString = `
          <div style="width: 160px; text-align: left; font-family: 'Montserrat', sans-serif;">
            <img src="${eventoEncontrado.imageUrl}" 
                 style="width: 100%; height: 80px; object-fit: cover; border-radius: 8px; margin-bottom: 8px;">
            <h6 style="margin: 0; font-size: 14px; font-weight: 600;">${eventoEncontrado.nome}</h6>
            <a href="${eventoEncontrado.paginaUrl}" 
               style="font-size: 12px; text-decoration: none; color: #007bff;">
               Ver detalhes do evento
            </a>
          </div>
        `;
        
        infoWindow.setContent(contentString);
        infoWindow.setPosition(eventoEncontrado.posicao);
        infoWindow.open(map);
      });

      suggestionsContainer.appendChild(item);
    });
  });

  // Opcional: Esconde a lista se clicar em qualquer lugar fora da barra
  document.addEventListener("click", (e) => {
    if (!e.target.closest('.search-wrapper')) {
      suggestionsContainer.style.display = "none";
    }
  });
}


/**
 * Cria o marcador customizado com OverlayView (o que você gostou)
 * e adiciona o evento de clique para abrir o popup (InfoWindow)
 */
function createCustomMarker(map, evento, infoWindow) {
  
  // Cria o elemento HTML principal do marcador
  const markerDiv = document.createElement("div");
  markerDiv.style.width = "100px";
  markerDiv.style.height = "70px";
  markerDiv.style.borderRadius = "12px";
  markerDiv.style.overflow = "hidden";
  markerDiv.style.border = "4px solid white";
  markerDiv.style.boxShadow = "0px 2px 6px rgba(0,0,0,0.3)";
  markerDiv.style.backgroundColor = "#fff";
  markerDiv.style.cursor = "pointer"; // Indica que é clicável

  // Cria a imagem dentro do marcador
  const img = document.createElement("img");
  img.src = evento.imageUrl;
  img.style.width = "100%";
  img.style.height = "100%";
  img.style.objectFit = "cover";

  markerDiv.appendChild(img);

  // Adiciona o evento de clique para abrir o popup
  markerDiv.addEventListener("click", () => {
    
    // ==========================================================
    // === CORREÇÃO ESTÁ AQUI: Usando "evento" e não "eventoEncontrado" ===
    // (O bug que eu causei antes está corrigido)
    // ==========================================================
    const contentString = `
      <div style="width: 160px; text-align: left; font-family: 'Montserrat', sans-serif;">
        <img src="${evento.imageUrl}" 
             style="width: 100%; height: 80px; object-fit: cover; border-radius: 8px; margin-bottom: 8px;">
        <h6 style="margin: 0; font-size: 14px; font-weight: 600;">${evento.nome}</h6>
        <a href="${evento.paginaUrl}" 
           style="font-size: 12px; text-decoration: none; color: #007bff;">
           Ver detalhes do evento
        </a>
      </div>
    `;
    
    infoWindow.setContent(contentString);
    infoWindow.setPosition(evento.posicao);
    infoWindow.open(map);
  });


  // --- Classe OverlayView para renderizar o HTML no mapa ---
  class CustomMarker extends google.maps.OverlayView {
    constructor(position, element) {
      super();
      this.position = position;
      this.element = element;
    }

    onAdd() {
      this.getPanes().overlayImage.appendChild(this.element);
    }

    draw() {
      const overlayProjection = this.getProjection();
      const googlePosition = new google.maps.LatLng(this.position.lat, this.position.lng);
      const pos = overlayProjection.fromLatLngToDivPixel(googlePosition);
      
      if (pos) {
        this.element.style.position = "absolute";
        this.element.style.left = pos.x - 50 + "px"; // (metade da largura de 100px)
        this.element.style.top = pos.y - 35 + "px";  // (metade da altura de 70px)
      }
    }

    onRemove() {
      if (this.element.parentNode) {
        this.element.parentNode.removeChild(this.element);
      }
    }
  }

  // Cria a instância do marcador customizado e o adiciona ao mapa
  const customMarker = new CustomMarker(evento.posicao, markerDiv);
  customMarker.setMap(map);
}