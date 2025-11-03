
function updateEventInfo(swiperInstance) {

    const activeSlide = swiperInstance.slides[swiperInstance.activeIndex];

    const nome = activeSlide.dataset.eventoNome;
    const local = activeSlide.dataset.eventoLocal;
    const data = activeSlide.dataset.eventoData;

    const nomeElement = document.querySelector('.event-info h3');
    const detalhesElement = document.querySelector('.event-info p');

    if (nomeElement) {
        nomeElement.textContent = nome;
    }
    if (detalhesElement) {

        detalhesElement.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${local} <i class="fa-solid fa-calendar-days"></i> ${data}`;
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