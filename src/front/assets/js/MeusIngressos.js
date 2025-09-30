
const evento = {
  titulo: "Projeto X Night Market",
  data: "Terça-Feira 12/11/2026",
  imagem: "../assets/img/Santa-Sexta.png"
};


const container = document.getElementById("container");

const card = document.createElement("div");
card.classList.add("evento-card");

const img = document.createElement("img");
img.src = evento.imagem;
img.alt = "Capa do Evento";
img.classList.add("evento-img");

const infoDiv = document.createElement("div");
infoDiv.classList.add("evento-info");

const nome = document.createElement("span");
nome.classList.add("evento-nome");
nome.textContent = evento.titulo;

const data = document.createElement("span");
data.classList.add("evento-data");
data.textContent = evento.data;

infoDiv.appendChild(nome);
infoDiv.appendChild(data);


const btn = document.createElement("button");
btn.classList.add("download-btn");

const icon = document.createElement("img");
icon.src = "../assets/img/iconePDF.png";
icon.alt = "Baixar PDF";
icon.style.width = "24px";  
icon.style.height = "24px";

btn.appendChild(icon);

btn.addEventListener("click", async () => {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  
  doc.setFontSize(18);
  doc.text(evento.titulo, 10, 20);

  
  doc.setFontSize(12);
  doc.text(evento.data, 10, 30);

  
  const imgData = await carregarImagemBase64(evento.imagem);
  doc.addImage(imgData, "JPEG", 10, 40, 80, 80);

  doc.save("evento.pdf");
});


card.appendChild(img);
card.appendChild(infoDiv);
card.appendChild(btn);
container.appendChild(card);


function carregarImagemBase64(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = url;
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);
      resolve(canvas.toDataURL("image/jpeg"));
    };
    img.onerror = reject;
  });
}
