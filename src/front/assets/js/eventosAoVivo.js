// --- 1. Configurações e API ---
const API_URL = 'http://localhost:8080'; 

// --- 2. Geração de HTML (createEventCardHTML) ---

function createEventCardHTML(evento, isLive) {
    const eventLink = `/pages/detalhe-evento.html?id=${evento.idEvent}`;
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

// --- 3. Chamada à API e Renderização (loadAndPopulateEvents) ---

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

// --- 4. Inicialização do Swiper (initializeSwiper) ---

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

// --- 5. Inicialização Principal (DOMContentLoaded) ---
document.addEventListener('DOMContentLoaded', () => {
    loadAndPopulateEvents('/eventos/ao-vivo', 'eventos-ao-vivo-wrapper', '#live-carousel-1', true);
    loadAndPopulateEvents('/eventos/hoje', 'eventos-acontecendo-hoje-wrapper', '#live-carousel-2', false);
});