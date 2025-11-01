// =============================================================
// === 1. DADOS MOCKADOS (Simulação do Backend) ===
// =============================================================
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

// =============================================================
// === 2. FUNÇÃO PRINCIPAL (initMap) ===
// =============================================================
function initMap() {

  const posicaoInicial = { lat: -19.9191, lng: -43.9386 };

  const map = new google.maps.Map(document.getElementById("map"), {
    center: posicaoInicial,
    zoom: 13,
    mapTypeControl: false,
    streetViewControl: false,
  });

  const infoWindow = new google.maps.InfoWindow();

  mockEventos.forEach(evento => {
    createCustomMarker(map, evento, infoWindow);
  });

  // =============================================================
  // === 3. FUNCIONALIDADE: Pesquisa com Sugestões ===
  // =============================================================
  const input = document.getElementById("autocomplete-input");
  const suggestionsContainer = document.getElementById("search-suggestions");

  input.addEventListener("input", () => {
    const termoBusca = input.value.trim().toLowerCase();
    suggestionsContainer.innerHTML = ""; 

    if (termoBusca === "") {
      suggestionsContainer.style.display = "none";
      return;
    }

    const eventosFiltrados = mockEventos.filter(evento => 
      evento.nome.toLowerCase().includes(termoBusca)
    );

    if (eventosFiltrados.length === 0) {
      suggestionsContainer.style.display = "none";
      return;
    }

    suggestionsContainer.style.display = "block";
    eventosFiltrados.forEach(eventoEncontrado => {
      const item = document.createElement("a");
      item.classList.add("list-group-item", "list-group-item-action");
      item.textContent = eventoEncontrado.nome;

      item.addEventListener("click", (e) => {
        e.preventDefault(); 
        input.value = eventoEncontrado.nome;
        suggestionsContainer.style.display = "none";

        map.setCenter(eventoEncontrado.posicao);
        map.setZoom(17);
        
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

  document.addEventListener("click", (e) => {
    if (!e.target.closest('.search-wrapper')) {
      suggestionsContainer.style.display = "none";
    }
  });

  // =============================================================
  // === 4. FUNCIONALIDADE: Contador de Eventos Visíveis ===
  // =============================================================
  const countElement = document.getElementById("visible-count");

  map.addListener("idle", () => {
    
    const bounds = map.getBounds();
    
    if (!bounds) {
      return;
    }

    let visibleCount = 0;

    mockEventos.forEach(evento => {
      const eventoPosicao = new google.maps.LatLng(evento.posicao.lat, evento.posicao.lng);
      
      if (bounds.contains(eventoPosicao)) {
        visibleCount++;
      }
    });

    countElement.textContent = visibleCount;
  });

} // <-- FIM DA FUNÇÃO initMap()


// =============================================================
// === 5. FUNÇÃO AUXILIAR: Criar Marcador Customizado ===
// =============================================================
function createCustomMarker(map, evento, infoWindow) {
  
  const markerDiv = document.createElement("div");
  markerDiv.style.width = "100px";
  markerDiv.style.height = "70px";
  markerDiv.style.borderRadius = "12px";
  markerDiv.style.overflow = "hidden";
  markerDiv.style.border = "4px solid white";
  markerDiv.style.boxShadow = "0px 2px 6px rgba(0,0,0,0.3)";
  markerDiv.style.backgroundColor = "#fff";
  markerDiv.style.cursor = "pointer";

  const img = document.createElement("img");
  img.src = evento.imageUrl;
  img.style.width = "100%";
  img.style.height = "100%";
  img.style.objectFit = "cover";

  markerDiv.appendChild(img);

  markerDiv.addEventListener("click", () => {
    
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
        this.element.style.left = pos.x - 50 + "px";
        this.element.style.top = pos.y - 35 + "px";
      }
    }

    onRemove() {
      if (this.element.parentNode) {
        this.element.parentNode.removeChild(this.element);
      }
    }
  }

  const customMarker = new CustomMarker(evento.posicao, markerDiv);
  customMarker.setMap(map);
}