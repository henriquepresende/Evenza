// Adiciona um "ouvinte" para rodar o código apenas quando o HTML estiver 100% carregado
document.addEventListener('DOMContentLoaded', () => {

    // --- SEU CÓDIGO ANTIGO DOS CARROSSÉIS ---
    // Inicializa o primeiro carrossel de eventos ('mais comprados')
    const swiperEventos1 = new Swiper('.event-carousel-1', {
        // Quantos slides mostrar. 'auto' permite larguras diferentes
        slidesPerView: 'auto', 
        // Espaço entre os slides
        spaceBetween: 20, 
        // Habilita os botões de navegação
        navigation: {
          nextEl: '.event-carousel-1 .swiper-button-next',
          prevEl: '.event-carousel-1 .swiper-button-prev',
        },
        // Breakpoints para responsividade (opcional, mas recomendado)
        breakpoints: {
            // quando a tela for >= 768px
            768: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
            // quando a tela for >= 1024px
            1024: {
              slidesPerView: 4,
              spaceBetween: 20,
            },
        }
    });

    // Inicializa o segundo carrossel de eventos ('o que fazer hoje')
    const swiperEventos2 = new Swiper('.event-carousel-2', {
        slidesPerView: 'auto',
        spaceBetween: 20,
        navigation: {
          nextEl: '.event-carousel-2 .swiper-button-next',
          prevEl: '.event-carousel-2 .swiper-button-prev',
        },
        breakpoints: {
            768: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 4,
              spaceBetween: 20,
            },
        }
    });

    const logoutButton = document.getElementById('logout-button');


    if (logoutButton) {
        logoutButton.addEventListener('click', (event) => {

            event.preventDefault();
            sessionStorage.clear();

            window.location.href = 'pages/login.html';
        });
    }

});