// Arquivo: eventosAoVivo.js

// Carrossel para a seção "Ao Vivo Agora"
const swiperLive1 = new Swiper('#live-carousel-1', {
    slidesPerView: 'auto', 
    spaceBetween: 30, // Espaço entre os cards
    navigation: {
      nextEl: '#live-carousel-1 .swiper-button-next',
      prevEl: '#live-carousel-1 .swiper-button-prev',
    },
});

// Carrossel para a seção "Acontecendo Hoje"
const swiperLive2 = new Swiper('#live-carousel-2', {
    slidesPerView: 'auto', 
    spaceBetween: 30,
    navigation: {
      nextEl: '#live-carousel-2 .swiper-button-next',
      prevEl: '#live-carousel-2 .swiper-button-prev',
    },
});

// Carrossel para a seção "Neste Fim de Semana"
const swiperLive3 = new Swiper('#live-carousel-3', {
    slidesPerView: 'auto', 
    spaceBetween: 30,
    navigation: {
      nextEl: '#live-carousel-3 .swiper-button-next',
      prevEl: '#live-carousel-3 .swiper-button-prev',
    },
});