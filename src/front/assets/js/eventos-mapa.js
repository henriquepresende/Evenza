function initMap() {

  const posicaoInicial = { lat: -19.9191, lng: -43.9386 };

  // cria o mapa
  const map = new google.maps.Map(document.getElementById("map"), {
    center: posicaoInicial,
    zoom: 13,
    mapTypeControl: false,
    streetViewControl: false,
  });
// marcadores
  
// estilizacao dos marcadores

function createCustomMarker(map, position, imageUrl) {
  const markerDiv = document.createElement("div");
  markerDiv.style.width = "100px";
  markerDiv.style.height = "70px";
  markerDiv.style.borderRadius = "12px";
  markerDiv.style.overflow = "hidden";
  markerDiv.style.border = "4px solid white";
  markerDiv.style.boxShadow = "0px 2px 6px rgba(0,0,0,0.3)";
  markerDiv.style.backgroundColor = "#fff";

  const img = document.createElement("img");
  img.src = imageUrl;
  img.style.width = "100%";
  img.style.height = "100%";
  img.style.objectFit = "cover";

  markerDiv.appendChild(img);

  // OverlayView para jogar no mapa
  class CustomMarker extends google.maps.OverlayView {
    constructor(position, element) {
      super();
      this.position = position;
      this.element = element;
    }

    onAdd() {
      this.getPanes().overlayImage.appendChild(this.element);
    }

    draw() {
      const overlayProjection = this.getProjection();
      const pos = overlayProjection.fromLatLngToDivPixel(this.position);
      this.element.style.position = "absolute";
      this.element.style.left = pos.x - 30 + "px"; // centralizar
      this.element.style.top = pos.y - 30 + "px";
    }

    onRemove() {
      if (this.element.parentNode) {
        this.element.parentNode.removeChild(this.element);
      }
    }
  }

  const customMarker = new CustomMarker(position, markerDiv);
  customMarker.setMap(map);
}

// Exemplo de uso
createCustomMarker(map, { lat: -19.9191, lng: -43.9386 }, "../assets/img/dominguinho.jpg");

}