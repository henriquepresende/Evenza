// URL da sua API
const API_URL = 'http://localhost:8080';

// Adiciona um "ouvinte" para rodar o código apenas quando o HTML estiver 100% carregado
document.addEventListener('DOMContentLoaded', () => {

    // --- LÓGICA DE LOGOUT (Correta) ---
    const logoutButton = document.getElementById('logout-button');
    if (logoutButton) {
        logoutButton.addEventListener('click', (event) => {
            event.preventDefault();
            sessionStorage.clear();
            // Ajustei o caminho para voltar para a raiz antes de ir para 'pages'
            window.location.href = 'pages/login.html'; 
        });
    }

    // --- NOVAS FUNÇÕES PARA CARREGAR EVENTOS (Corrigidas) ---
    
    /**
     * Função principal para carregar e exibir os eventos da API
     */
    async function carregarEventosDaAPI() {
        try {
            // 1. Busca todos os eventos do backend
            const response = await fetch(`${API_URL}/eventos/all`);
            if (!response.ok) {
                throw new Error(`Falha ao buscar eventos: ${response.statusText}`);
            }
            const todosEventos = await response.json(); // Lista de EventoCardDTO

            // --- CORREÇÃO AQUI ---
            // Removemos a filtragem por categoria.
            // Agora, ambos os carrosséis receberão a *mesma lista* de eventos gerais.
            
            // 2. Renderiza os carrosséis
            // O carrossel ".event-carousel-1" mostrará os eventos gerais
            renderizarCarrossel('.event-carousel-1', todosEventos);
            
            // O carrossel ".event-carousel-2" também mostrará os eventos gerais
            renderizarCarrossel('.event-carousel-2', todosEventos);
            // --- FIM DA CORREÇÃO ---

        } catch (error) {
            console.error('Erro ao carregar eventos:', error);
            // Você pode adicionar uma mensagem de erro em algum lugar na tela se desejar
        }
    }

    /**
     * Renderiza um carrossel específico com uma lista de eventos
     * @param {string} swiperSelector - O seletor CSS do Swiper (ex: '.event-carousel-1')
     * @param {Array} eventos - A lista de eventos (EventoCardDTO)
     */
    function renderizarCarrossel(swiperSelector, eventos) {
        const swiperWrapper = document.querySelector(`${swiperSelector} .swiper-wrapper`);
        if (!swiperWrapper) {
            console.error(`Seletor do Swiper Wrapper não encontrado: ${swiperSelector} .swiper-wrapper`);
            return;
        }

        // Limpa o wrapper antes de adicionar novos slides
        swiperWrapper.innerHTML = ''; 

        // Se não houver eventos, pode mostrar uma mensagem
        if (eventos.length === 0) {
            swiperWrapper.innerHTML = '<p class="text-center p-3">Nenhum evento encontrado no momento.</p>';
        }

        // Cria o HTML de cada card e o adiciona no wrapper
        eventos.forEach(evento => {
            const slideHTML = criarCardEventoHTML(evento);
            swiperWrapper.insertAdjacentHTML('beforeend', slideHTML);
        });

        // (Re)Inicializa o Swiper DEPOIS que o HTML foi adicionado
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

    /**
     * Cria a string HTML para um único card de evento
     * @param {object} evento - Um objeto EventoCardDTO
     * @returns {string} - A string HTML do swiper-slide
     */
    function criarCardEventoHTML(evento) {
        // Formata a imagem (o backend envia Base64 puro)
        let imageUrl = evento.bannerEvent; //
        if (imageUrl && !imageUrl.startsWith('data:image')) {
            imageUrl = `data:image/jpeg;base64,${evento.bannerEvent}`;
        } else if (!imageUrl) {
            imageUrl = 'https://picsum.photos/seed/placeholder/400/400'; // Imagem placeholder
        }
        
        // Formata a data (ex: "SEX 03 DE OUT AS 23:00")
        const dataFormatada = formatarDataEvento(evento.inicioEvento); //
        
        // Formata o local (ex: "RIO DE JANEIRO, RJ")
        const localFormatado = `${evento.cidade} - ${evento.uf}`; //

        return `
            <div class="swiper-slide event-card">
                <img src="${imageUrl}" alt="${evento.nomeEvent}">
                <div class="info">
                    <h3>${evento.nomeEvent}</h3>
                    <p class="event-details">${dataFormatada}</p>
                    <p class="event-location">${localFormatado.toUpperCase()}</p>
                </div>
            </div>
        `;
    }

    /**
     * Formata uma data/hora (LocalDateTime do backend) para o padrão do layout.
     * @param {string} dataIso - (ex: "2025-10-03T23:00:00")
     * @returns {string} - (ex: "SEX 03 DE OUT AS 23:00")
     */
    function formatarDataEvento(dataIso) {
        try {
            const data = new Date(dataIso);
            const opcoes = {
                weekday: 'short', // SEX
                day: '2-digit',   // 03
                month: 'short',   // OUT
                hour: '2-digit',  // 23
                minute: '2-digit' // 00
            };
            let formatado = new Intl.DateTimeFormat('pt-BR', opcoes).format(data).toUpperCase();
            formatado = formatado.replace(/, /g, ' ').replace(' ', ' AS ');
            return formatado;
        } catch (e) {
            console.error("Erro ao formatar data:", dataIso, e);
            return "Data inválida";
        }
    }

    // --- FIM DAS NOVAS FUNÇÕES ---

    // Inicializa o carregamento dos eventos
    carregarEventosDaAPI();
});