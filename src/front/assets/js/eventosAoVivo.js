// --- 1. Configurações e API ---
const API_URL = 'http://localhost:8080';

// --- 2. Função de Verificação de Login (Nova Função) ---
async function verificarEstadoLogin() {
    const token = sessionStorage.getItem('auth-token');
    const botaoUser = document.getElementById('botao-user');
    const userDropdown = document.getElementById('user');
    
    // Mostra um botão de login simples se o token não existir
    if (!token) {
        mostrarBotaoLogin(userDropdown);
        return;
    }

    try {
        const response = await fetch(`${API_URL}/usuarios/me`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (!response.ok) {
            // Se o token for inválido/expirado, desloga
            sessionStorage.clear();
            mostrarBotaoLogin(userDropdown);
            return;
        }

        const usuario = await response.json();
        
        // Assumindo que o DTO do usuário tem 'nomeCompleto'
        if (usuario.nomeCompleto) {
            const nomeCompleto = usuario.nomeCompleto;
            const partesNome = nomeCompleto.split(' ');
            // Exibe apenas o primeiro e o último nome (ou dois primeiros, se preferir)
            const nomeExibicao = partesNome.length > 1 
                                 ? partesNome.slice(0, 2).join(' ') // Ex: Davi Martins
                                 : nomeCompleto;
            
            botaoUser.textContent = nomeExibicao;
        }
        
        // Garante que o dropdown está visível
        userDropdown.style.display = 'block';

    } catch (error) {
        console.error("Erro ao buscar usuário logado:", error);
        // Em caso de erro de rede ou API, trata como deslogado
        sessionStorage.clear();
        mostrarBotaoLogin(userDropdown);
    }
}

/**
 * Substitui o dropdown de usuário por um botão de Login.
 */
function mostrarBotaoLogin(container) {
    container.innerHTML = `
        <a href="login.html" class="btn btn-primary">Login</a>
    `;
    // Esconde o dropdown para não aparecer quando não está logado
    const dropdownButton = container.querySelector('.dropdown-toggle');
    if (dropdownButton) dropdownButton.style.display = 'none';
}


// --- 3. Geração de HTML (createEventCardHTML) ---

function createEventCardHTML(evento, isLive) {
    const eventLink = `comentariosAoVivo.html?id=${evento.idEvent}`;
    const imageUrl = evento.bannerEvent || 'https://picsum.photos/400/400'; 
    
    const liveIndicator = isLive ? '<p class="live-indicator">Ao Vivo</p>' : '';
    
    const locationDisplay = `${evento.nomeLocalEvent} - ${evento.cidade}, ${evento.uf}`; 

    return `
        <div class="swiper-slide">
            <div class="event-card">
                <a href="${eventLink}" class="card-link">
                    <img src="${imageUrl}" alt="${evento.nomeEvent}">
                    <div class="info">
                        <h3>${evento.nomeEvent}</h3>
                        <p class="event-location">${locationDisplay}</p>
                        ${liveIndicator}
                    </div>
                </a>
            </div>
        </div>
    `;
}

// --- 4. Chamada à API e Renderização (loadAndPopulateEvents) ---

async function loadAndPopulateEvents(path, wrapperId, swiperId, isLiveSection = false) {
    const wrapper = document.getElementById(wrapperId);
    if (!wrapper) {
        console.error(`Wrapper com ID ${wrapperId} não encontrado.`);
        return;
    }
    
    wrapper.innerHTML = ''; 

    try {
        const response = await fetch(`${API_URL}${path}`);
        
        if (!response.ok) {
            throw new Error(`Erro ao buscar eventos: ${response.statusText} (${response.status})`);
        }
        
        const eventos = await response.json();
        
        if (eventos && Array.isArray(eventos) && eventos.length > 0) {
            eventos.forEach(evento => {
                wrapper.innerHTML += createEventCardHTML(evento, isLiveSection);
            });
        } else {
             wrapper.innerHTML = '<div class="p-4 text-center">Nenhum evento encontrado nesta categoria.</div>';
        }

        initializeSwiper(swiperId);

    } catch (error) {
        console.error(`Erro ao carregar dados dos eventos do endpoint ${path}:`, error);
        wrapper.innerHTML = '<div class="p-4 text-center">Não foi possível carregar os eventos. Verifique a URL e o CORS.</div>';
    }
}

// --- 5. Inicialização do Swiper (initializeSwiper) ---

function initializeSwiper(selector) {
    if (!window.swipers) {
        window.swipers = {};
    }
    if (window.swipers[selector]) {
        window.swipers[selector].destroy(true, true);
    }
    
    const newSwiper = new Swiper(selector, {
        slidesPerView: 'auto',
        spaceBetween: 30,
        navigation: {
            nextEl: `${selector} .swiper-button-next`,
            prevEl: `${selector} .swiper-button-prev`,
        },
        observer: true,
        observeParents: true,
    });
    
    window.swipers[selector] = newSwiper;
}

// --- 6. Inicialização Principal (DOMContentLoaded) ---
document.addEventListener('DOMContentLoaded', () => {
    // Carrega e exibe o nome do usuário antes de carregar os eventos
    verificarEstadoLogin(); 
    
    // Carrega os carrosséis de eventos
    loadAndPopulateEvents('/eventos/ao-vivo', 'eventos-ao-vivo-wrapper', '#live-carousel-1', true);
    loadAndPopulateEvents('/eventos/hoje', 'eventos-acontecendo-hoje-wrapper', '#live-carousel-2', false);
});