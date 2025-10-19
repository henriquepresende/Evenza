
<<<<<<< HEAD

const cardData = {
  img: "../assets/img/Santa-Sexta.png",
=======
// app.js

const cardData = {
  img: "../assets/img/Santa-Sexta.png", // coloque o caminho correto da imagem
>>>>>>> pedro
  title: "SANTA SEXTA – OPEN BAR",
  local: "RIO DE JANEIRO – RIO DE JANEIRO, RJ",
  date: "SEX 03 DE OUT AS 23:00"
};

const container = document.getElementById("cards-container");

<<<<<<< HEAD

=======
// Criar o card de destaque (apenas imagem)
>>>>>>> pedro
const bigCard = document.createElement("div");
bigCard.classList.add("card", "card-big");
bigCard.innerHTML = `
 <h2>Destaque</h2>    
<div class="card-image big-image">
  <img src="${cardData.img}" alt="${cardData.title}">
  </div>
 
`;
container.appendChild(bigCard);

<<<<<<< HEAD
=======
// Criar os outros 8 cards
>>>>>>> pedro
for (let i = 0; i < 10; i++) {
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <div class="card-image">
      <img src="${cardData.img}" alt="${cardData.title}">
    </div>
    <div class="card-text">
      <h3>${cardData.title}</h3>
      <p class="local">${cardData.local}</p>
      <p class="date">${cardData.date}</p>
    </div>
  `;

  container.appendChild(card);
}

const inputPesquisa = document.getElementById("pesquisar");
const btnPesquisa = document.getElementById("btn-pesquisar");
const filtroCategoria = document.getElementById("filtro-categoria");
const filtroData = document.getElementById("filtro-data");
const filtroPreco = document.getElementById("filtro-preco");

function filtrarCards() {
  const texto = inputPesquisa.value.toLowerCase();
  const categoria = filtroCategoria.value;
  const dataSelecionada = filtroData.value;
  const preco = filtroPreco.value;

  const cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    const titulo = card.querySelector(".card-text h3")?.textContent.toLowerCase() || "";
    const dataCard = card.querySelector(".date")?.textContent || "";
    const mostrar =
      (!texto || titulo.includes(texto)) &&
      (!dataSelecionada || dataCard.includes(dataSelecionada)) &&
      (!categoria || titulo.includes(categoria)) &&
      (!preco || titulo.includes(preco));

    card.style.display = mostrar ? "flex" : "none";
  });
}

<<<<<<< HEAD

=======
// Eventos
>>>>>>> pedro
btnPesquisa.addEventListener("click", filtrarCards);
inputPesquisa.addEventListener("input", filtrarCards);
filtroCategoria.addEventListener("change", filtrarCards);
filtroData.addEventListener("change", filtrarCards);
filtroPreco.addEventListener("change", filtrarCards);