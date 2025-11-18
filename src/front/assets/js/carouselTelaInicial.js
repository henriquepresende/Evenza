function updateEventInfo(swiperInstance) {
    const activeSlide = swiperInstance.slides[swiperInstance.activeIndex];

    if (!activeSlide) {
        return;
    }
    // ------------------------------------

    const nome = activeSlide.dataset.eventoNome;
    const local = activeSlide.dataset.eventoLocal;
    const data = activeSlide.dataset.eventoData;

    const nomeElement = document.querySelector('.event-info h3');
    const detalhesElement = document.querySelector('.event-info p');

    if (nomeElement) {
        nomeElement.textContent = nome || ''; // Garante que não mostre 'undefined'
    }
    if (detalhesElement) {
        // Verifica se os dados existem antes de montar o HTML
        const localTexto = local ? `<i class="fa-solid fa-location-dot"></i> ${local}` : '';
        const dataTexto = data ? `<i class="fa-solid fa-calendar-days"></i> ${data}` : '';
        
        detalhesElement.innerHTML = `${localTexto} ${dataTexto}`;
    }
}

const swiper = new Swiper('.swiper', {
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

    on: {
        init: function () {
            updateEventInfo(this);
        },

        slideChange: function () {
            updateEventInfo(this);
        }
    }
});