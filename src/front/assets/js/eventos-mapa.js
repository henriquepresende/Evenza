// Função chamada automaticamente pelo Google Maps (callback)
function initMap() {
  // Posição inicial (pode ser ajustada para localização real)
  const posicaoInicial = { lat: -19.9191, lng: -43.9386 }; // Belo Horizonte

  // Cria o mapa
  const map = new google.maps.Map(document.getElementById("map"), {
    center: posicaoInicial,
    zoom: 13,
    mapTypeControl: false,
    streetViewControl: false,
  });

  // Adiciona um marcador inicial (só pra teste)
  new google.maps.Marker({
    position: posicaoInicial,
    map: map,
    title: "Evento inicial",
  });
}
