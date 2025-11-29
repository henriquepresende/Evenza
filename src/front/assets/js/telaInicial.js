// URL da sua API
const API_URL = 'http://localhost:8080';

// Adiciona um "ouvinte" para rodar o código apenas quando o HTML estiver 100% carregado
document.addEventListener('DOMContentLoaded', () => {

    verificarEstadoLogin();

    // --- LÓGICA DE LOGOUT ---
    const logoutButton = document.getElementById('logout-button');
    if (logoutButton) {
        logoutButton.addEventListener('click', (event) => {
            event.preventDefault();
            sessionStorage.clear();
            window.location.href = 'index.html'; 
        });
    }

    // --- LÓGICA DE CARREGAR EVENTOS ---
    
    async function carregarEventosDaAPI() {
        try {
            const response = await fetch(`${API_URL}/eventos/all`);
            if (!response.ok) {
                throw new Error(`Falha ao buscar eventos: ${response.statusText}`);
            }
            const todosEventos = await response.json(); // Lista de EventoCardDTO

            // 1. Renderiza os Carrosséis Secundários (existentes)
            renderizarCarrossel('.event-carousel-1', todosEventos);
            renderizarCarrossel('.event-carousel-2', todosEventos);

            // 2. Lógica do Carrossel Principal (NOVO)
            // Filtra eventos que NÃO estão encerrados e pega os 5 primeiros
            const eventosDestaque = todosEventos
                .filter(e => e.statusEventoADM !== 'ENCERRADO')
                .slice(0, 5);

            renderizarCarrosselPrincipal('.main-carousel', eventosDestaque);

        } catch (error) {
            console.error('Erro ao carregar eventos:', error);
        }
    }

    // --- Renderização dos Carrosséis Secundários (Mantida igual) ---
    function renderizarCarrossel(swiperSelector, eventos) {
        const swiperWrapper = document.querySelector(`${swiperSelector} .swiper-wrapper`);
        if (!swiperWrapper) return;

        swiperWrapper.innerHTML = ''; 

        if (eventos.length === 0) {
            swiperWrapper.innerHTML = '<p class="text-center p-3">Nenhum evento encontrado.</p>';
        }

        eventos.forEach(evento => {
            const slideHTML = criarCardEventoHTML(evento);
            swiperWrapper.insertAdjacentHTML('beforeend', slideHTML);
        });

        new Swiper(swiperSelector, {
            slidesPerView: 'auto',
            spaceBetween: 20,
            navigation: {
                nextEl: `${swiperSelector} .swiper-button-next`,
                prevEl: `${swiperSelector} .swiper-button-prev`,
            },
            breakpoints: {
                768: { slidesPerView: 3, spaceBetween: 20 },
                1024: { slidesPerView: 4, spaceBetween: 20 },
            }
        });
    }

    // --- Renderização do Carrossel Principal (NOVA) ---
    function renderizarCarrosselPrincipal(swiperSelector, eventos) {
        const swiperWrapper = document.querySelector(`${swiperSelector} .swiper-wrapper`);
        if (!swiperWrapper) return;

        swiperWrapper.innerHTML = '';

        if (eventos.length === 0) {
            swiperWrapper.innerHTML = '<div class="swiper-slide"><p class="text-center text-white mt-5">Sem eventos em destaque</p></div>';
            return;
        }

        eventos.forEach(evento => {
            // Usa sua função existente de formatação de data
            const dataFormatada = formatarDataEvento(evento.inicioEvento); 
            // Usa sua lógica de local
            const localFormatado = `${evento.cidade} - ${evento.uf}`;

            // Formata imagem
            let imageUrl = evento.bannerEvent;
            if (imageUrl && !imageUrl.startsWith('data:image')) {
                imageUrl = `data:image/jpeg;base64,${evento.bannerEvent}`;
            } else if (!imageUrl) {
                imageUrl = 'https://picsum.photos/seed/placeholder/800/400';
            }

            // Cria o slide com os atributos data-* para o script 'carouselTelaInicial.js' ler
            const slideHTML = `
                <div class="swiper-slide" 
                     data-evento-nome="${evento.nomeEvent}" 
                     data-evento-local="${localFormatado}" 
                     data-evento-data="${dataFormatada}">
                    <a href="pages/detalhes.html?id=${evento.idEvent}">
                        <img src="${imageUrl}" alt="${evento.nomeEvent}" style="width: 100%; height: 100%; object-fit: cover;">
                    </a>
                </div>
            `;
            swiperWrapper.insertAdjacentHTML('beforeend', slideHTML);
        });

        // Inicializa o Swiper Principal (Configuração específica dele)
        const mainSwiper = new Swiper(swiperSelector, {
            effect: 'coverflow',
            grabCursor: true,
            centeredSlides: true,
            slidesPerView: 'auto',
            coverflowEffect: {
                rotate: 0,
                stretch: 0,
                depth: 200,
                modifier: 1,
                slideShadows: false,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            // Integração com o carouselTelaInicial.js (updateEventInfo)
            on: {
                init: function () {
                    if(typeof updateEventInfo === 'function') updateEventInfo(this);
                },
                slideChange: function () {
                    if(typeof updateEventInfo === 'function') updateEventInfo(this);
                }
            }
        });
    }

    // --- Funções Auxiliares (Mantidas) ---

    function criarCardEventoHTML(evento) {
        let imageUrl = evento.bannerEvent; 
        if (imageUrl && !imageUrl.startsWith('data:image')) {
            imageUrl = `data:image/jpeg;base64,${evento.bannerEvent}`;
        } else if (!imageUrl) {
            imageUrl = 'https://picsum.photos/seed/placeholder/400/400';
        }
        
        const dataFormatada = formatarDataEvento(evento.inicioEvento); 
        const localFormatado = `${evento.cidade} - ${evento.uf}`;

        return `
            <div class="swiper-slide event-card">
            <a href="pages/detalhes.html?id=${evento.idEvent}">
                <img src="${imageUrl}" alt="${evento.nomeEvent}">
                <div class="info">
                    <h3>${evento.nomeEvent}</h3>
                    <p class="event-details">${dataFormatada}</p>
                    <p class="event-location">${localFormatado.toUpperCase()}</p>
                </div>
            </a>
            </div>
        `;
    }

    function formatarDataEvento(dataIso) {
        try {
            const data = new Date(dataIso);
            const opcoes = {
                weekday: 'short', 
                day: '2-digit',   
                month: 'short',   
                hour: '2-digit',  
                minute: '2-digit'
            };
            let formatado = new Intl.DateTimeFormat('pt-BR', opcoes).format(data).toUpperCase();
            formatado = formatado.replace(/, /g, ' ').replace(' ', ' AS ');
            return formatado;
        } catch (e) {
            console.error("Erro ao formatar data:", dataIso, e);
            return "Data inválida";
        }
    }

    // Inicializa
    carregarEventosDaAPI();

    // --- LÓGICA DE PESQUISA (Mantida) ---
    const formPesquisa = document.getElementById('form-pesquisa-nav');
    const inputPesquisa = document.getElementById('input-pesquisa-nav');

    if (formPesquisa && inputPesquisa) {
        formPesquisa.addEventListener('submit', (event) => {
            event.preventDefault(); 
            const termoBusca = inputPesquisa.value.trim();
            if (termoBusca) {
                const termoCodificado = encodeURIComponent(termoBusca);
                window.location.href = `pages/pesquisaEvento.html?busca=${termoCodificado}`;
            }
        });
    }
});

// --- LÓGICA DE USUÁRIO (Mantida) ---
async function verificarEstadoLogin() {
    const token = sessionStorage.getItem('auth-token');
    const userNavContainer = document.getElementById('user'); 

    if (!userNavContainer) return; 

    if (token) {
        try {
            const response = await fetch(`${API_URL}/usuarios/me`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (!response.ok) throw new Error('Token inválido');
            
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
            sessionStorage.clear();
            mostrarBotaoLogin(userNavContainer);
        }
    } else {
        mostrarBotaoLogin(userNavContainer);
    }
}

function mostrarBotaoLogin(container) {
    container.innerHTML = ''; 
    const loginLink = document.createElement('a');
    loginLink.href = 'pages/login.html';
    loginLink.textContent = 'Login';
    loginLink.className = 'btn'; 
    loginLink.style.width = '100%';
    loginLink.style.height = '100%';
    loginLink.style.borderRadius = '16px'; 
    loginLink.style.lineHeight = '1.5'; 
    container.appendChild(loginLink);
    container.style.display = 'block'; 
}