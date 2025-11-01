// Dados "mockados" para simular o backend
// ADICIONE AS IMAGENS 'foto-show-rock.jpg' e 'foto-feira.jpg' na sua pasta ../assets/img/
const mockEventos = [
  {
    id: 1,
    nome: "Dominguinho Bão",
    posicao: { lat: -19.9191, lng: -43.9386 },
    imageUrl: "../assets/img/dominguinho.jpg", // Use a imagem que você já tem
    paginaUrl: "detalhes-evento-1.html" // Página de destino
  },
  {
    id: 2,
    nome: "Show de Rock na Praça",
    posicao: { lat: -19.9245, lng: -43.9352 },
    imageUrl: "../assets/img/foto-show-rock.jpg", // Adicione esta imagem na sua pasta
    paginaUrl: "detalhes-evento-2.html"
  },
    {
    id: 3,
    nome: "Feira de Gastronomia",
    posicao: { lat: -19.9320, lng: -43.9390 },
    imageUrl: "../assets/img/foto-feira.jpg", // Adicione esta imagem na sua pasta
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
}

/**
 * Cria um marcador customizado e adiciona o evento de clique para abrir o popup (InfoWindow)
 * @param {google.maps.Map} map - O mapa onde o marcador será adicionado
 * @param {object} evento - O objeto do evento (do mockEventos)
 * @param {google.maps.InfoWindow} infoWindow - A instância da InfoWindow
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

  // NOVO: Adiciona o evento de clique para abrir o popup
  markerDiv.addEventListener("click", () => {
    
    // 1. Cria o conteúdo HTML para o popup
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
    
    // 2. Define o conteúdo e a posição da InfoWindow
    infoWindow.setContent(contentString);
    infoWindow.setPosition(evento.posicao);
    
    // 3. Abre a InfoWindow no mapa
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
      // Adiciona o elemento ao painel "overlayImage"
      this.getPanes().overlayImage.appendChild(this.element);
    }

    draw() {
      const overlayProjection = this.getProjection();
      
      // Converte a posição lat/lng para um objeto LatLng do Google
      const googlePosition = new google.maps.LatLng(this.position.lat, this.position.lng);
      
      // Converte a posição do mapa para pixels na tela
      const pos = overlayProjection.fromLatLngToDivPixel(googlePosition);
      
      if (pos) {
        this.element.style.position = "absolute";
        // Ajusta a posição do pixel para centralizar o marcador
        this.element.style.left = pos.x - 50 + "px"; // (metade da largura de 100px)
        this.element.style.top = pos.y - 35 + "px";  // (metade da altura de 70px)
      }
    }

    onRemove() {
      // Remove o elemento se o marcador for removido do mapa
      if (this.element.parentNode) {
        this.element.parentNode.removeChild(this.element);
      }
    }
  }

  // Cria a instância do marcador customizado e o adiciona ao mapa
  const customMarker = new CustomMarker(evento.posicao, markerDiv);
  customMarker.setMap(map);
}