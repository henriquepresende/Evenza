// --- 1. Configurações e API ---
const API_URL = 'http://localhost:8080';

// --- 2. FUNÇÃO PRINCIPAL (initMap) ---
async function initMap() { 

  verificarEstadoLogin();

  let eventos = []; 

  // --- 2.1 Buscar e Adaptar Dados do Backend ---
  try {
    const response = await fetch(`${API_URL}/eventos/mapa`);
    
    if (!response.ok) {
      throw new Error(`Falha ao buscar eventos: ${response.statusText}`);
    }
    
    const eventosDoBackend = await response.json(); 

    eventos = eventosDoBackend.map(evento => {
      
      let imageUrl = evento.bannerEvent;
      if (imageUrl && !imageUrl.startsWith('data:image')) {
        imageUrl = `data:image/jpeg;base64,${evento.bannerEvent}`;
      }

      return {
        id: evento.id,
        nome: evento.nomeEvent,
        imageUrl: imageUrl,
        paginaUrl: `detalhes.html?id=${evento.id}`,
        posicao: {
          lat: evento.latitude,
          lng: evento.longitude
        }
      };
    });

  } catch (error) {
    console.error("Erro ao carregar eventos do backend:", error);
    const overlay = document.getElementById("map-overlay");
    overlay.textContent = "Não foi possível carregar os eventos. Tente novamente.";
    overlay.classList.add("active");
    return; 
  }

  // --- 2.2 Configuração Inicial do Mapa ---
  const posicaoInicial = { lat: -19.9191, lng: -43.9386 }; 
  const map = new google.maps.Map(document.getElementById("map"), {
    center: posicaoInicial,
    zoom: 13,
    mapTypeControl: false,
    streetViewControl: false,
  });

  const infoWindow = new google.maps.InfoWindow();

  // --- 2.3 Criação dos Marcadores ---
  eventos.forEach(evento => {
    createCustomMarker(map, evento, infoWindow);
  });

  // --- 3. FUNCIONALIDADE: Pesquisa com Sugestões ---
  const input = document.getElementById("autocomplete-input");
  const suggestionsContainer = document.getElementById("search-suggestions");

  input.addEventListener("input", () => {
    const termoBusca = input.value.trim().toLowerCase();
    suggestionsContainer.innerHTML = ""; 

    if (termoBusca === "") {
      suggestionsContainer.style.display = "none";
      return;
    }
    const eventosFiltrados = eventos.filter(evento =>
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
                 style="width: 100%; height: 80px; object-fit: cover; border-radius: 8px; margin-bottom: 8px;"
                 onerror="this.onerror=null; this.src='../assets/img/placeholder.png';">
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

  // --- 4. FUNCIONALIDADE: Contador de Eventos Visíveis ---
  const countElement = document.getElementById("visible-count");
  map.addListener("idle", () => {
    const bounds = map.getBounds();
    if (!bounds) {
      if(eventos.length > 0) countElement.textContent = eventos.length;
      return;
    }
    let visibleCount = 0;
    eventos.forEach(evento => {
      const eventoPosicao = new google.maps.LatLng(evento.posicao.lat, evento.posicao.lng);
      if (bounds.contains(eventoPosicao)) {
        visibleCount++;
      }
    });
    countElement.textContent = visibleCount;
  });
  google.maps.event.trigger(map, 'idle');
}

// --- 5. FUNÇÃO AUXILIAR: Criar Marcador Customizado ---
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
  
  img.onerror = function() {
      this.onerror = null; 
      this.src = '../assets/img/placeholder.png';
      console.warn(`Falha ao carregar imagem: ${evento.nome}`);
  };

  markerDiv.appendChild(img);

  markerDiv.addEventListener("click", () => {
    const contentString = `
      <div style="width: 160px; text-align: left; font-family: 'Montserrat', sans-serif;">
        <img src="${evento.imageUrl}" 
             style="width: 100%; height: 80px; object-fit: cover; border-radius: 8px; margin-bottom: 8px;"
             onerror="this.onerror=null; this.src='../assets/img/placeholder.png';">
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