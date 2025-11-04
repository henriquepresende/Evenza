// URL da sua API
const API_URL = 'http://localhost:8080';

// Adiciona um "ouvinte" para rodar o código apenas quando o HTML estiver 100% carregado
document.addEventListener('DOMContentLoaded', () => {

    verificarEstadoLogin();

    // --- LÓGICA DE LOGOUT (Correta) ---
    const logoutButton = document.getElementById('logout-button');
    if (logoutButton) {
        logoutButton.addEventListener('click', (event) => {
            event.preventDefault();
            sessionStorage.clear();
            window.location.href = 'index.html'; 
        });
    }

    // --- LÓGICA DE CARREGAR EVENTOS (Correta) ---
    
    async function carregarEventosDaAPI() {
        try {
            const response = await fetch(`${API_URL}/eventos/all`);
            if (!response.ok) {
                throw new Error(`Falha ao buscar eventos: ${response.statusText}`);
            }
            const todosEventos = await response.json(); 

            renderizarCarrossel('.event-carousel-1', todosEventos);
            renderizarCarrossel('.event-carousel-2', todosEventos);

        } catch (error) {
            console.error('Erro ao carregar eventos:', error);
        }
    }

    function renderizarCarrossel(swiperSelector, eventos) {
        const swiperWrapper = document.querySelector(`${swiperSelector} .swiper-wrapper`);
        if (!swiperWrapper) {
            console.error(`Seletor do Swiper Wrapper não encontrado: ${swiperSelector} .swiper-wrapper`);
            return;
        }

        swiperWrapper.innerHTML = ''; 

        if (eventos.length === 0) {
            swiperWrapper.innerHTML = '<p class="text-center p-3">Nenhum evento encontrado no momento.</p>';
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

    // Inicializa o carregamento dos eventos
    carregarEventosDaAPI();


    // --- FUNÇÃO DE PESQUISA (NAVBAR) ---
    
    const formPesquisa = document.getElementById('form-pesquisa-nav');
    const inputPesquisa = document.getElementById('input-pesquisa-nav');

    if (formPesquisa && inputPesquisa) {
        
        formPesquisa.addEventListener('submit', (event) => {
            
            event.preventDefault(); 
            
            const termoBusca = inputPesquisa.value.trim();
            
            if (termoBusca) {
                const termoCodificado = encodeURIComponent(termoBusca);
                
                // --- CORREÇÃO DE TYPO AQUI (pesquisar -> pesquisa) ---
                window.location.href = `pages/pesquisaEvento.html?busca=${termoCodificado}`;
            }
        });
    }
    // --- FIM DA FUNÇÃO DE PESQUISA ---

});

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
    loginLink.href = 'pages/login.html';
    loginLink.textContent = 'Login';
    loginLink.className = 'btn'; 
    
    // Adiciona estilos para fazer o <a> preencher o <li>
    loginLink.style.width = '100%';
    loginLink.style.height = '100%';
    loginLink.style.borderRadius = '16px'; 
    loginLink.style.lineHeight = '1.5'; 

    container.appendChild(loginLink);
    container.style.display = 'block'; 
}