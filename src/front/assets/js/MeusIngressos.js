//-------------------------------------- BUSCAR INGRESSOS DO BACKEND --------------------------------------
async function carregarIngressos() {
  try {
    // [CORREÇÃO 1]: O token estava no localStorage e deveria estar no sessionStorage
    const token = sessionStorage.getItem("auth-token"); 

    const resposta = await fetch("http://localhost:8080/ingressos/meus-ingressos", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": token ? `Bearer ${token}` : ""
      }
    });

    if (!resposta.ok) {
      throw new Error("Erro ao buscar ingressos (Status: " + resposta.status + ")");
    }

    const dados = await resposta.json();
    renderizarIngressos(dados.ingressosCardDTOS);

  } catch (erro) {
    console.error("Erro ao integrar com backend:", erro);
    document.getElementById("container").innerHTML = `
      <p style="color:red; font-size:20px">Nenhum ingresso encontrado ou erro na autenticação.</p>
    `;
  }
}


//-------------------------------------- RENDERIZAR CARDS --------------------------------------
function renderizarIngressos(ingressos) {
  const container = document.getElementById("container");
  container.innerHTML = "";
  
  if (!ingressos || ingressos.length === 0) {
      container.innerHTML = `<p style="font-size:20px">Nenhum ingresso encontrado.</p>`;
      return;
  }

  ingressos.forEach(evento => {
    const card = document.createElement("div");
    card.classList.add("evento-card");

    const img = document.createElement("img");
    
    // [CORREÇÃO 2]: Usar a string Base64 diretamente (pois já tem o prefixo)
    if (evento.BannerEvent) {
      img.src = evento.BannerEvent; 
    } else {
      // Fallback para caso a imagem esteja nula no banco
      img.src = "../assets/img/banner-padrao.png"; // Um placeholder
    }
    img.alt = "Imagem do Evento";
    img.classList.add("evento-img");

    const infoDiv = document.createElement("div");
    infoDiv.classList.add("evento-info");

    const nome = document.createElement("span");
    nome.classList.add("evento-nome");
    nome.textContent = evento.NomeEvent;

    const data = document.createElement("span");
    data.classList.add("evento-data");

    const dataFormatada = new Date(evento.dataEvent)
      .toLocaleString("pt-BR", {
        dateStyle: "long",
        timeStyle: "short"
      });

    data.textContent = dataFormatada;

    infoDiv.appendChild(nome);
    infoDiv.appendChild(data);

    const btn = document.createElement("button");
    btn.classList.add("download-btn");
    btn.textContent = "Baixar PDF";
    btn.addEventListener("click", () => gerarPDF({
      titulo: evento.NomeEvent,
      data: dataFormatada,
      // Passa a string Base64 (que já tem o prefixo) para o PDF
      imagem: img.src 
    }));

    card.appendChild(img);
    card.appendChild(infoDiv);
    card.appendChild(btn);
    container.appendChild(card);
  });
}


//-------------------------------------- GERAR PDF --------------------------------------
// [CORREÇÃO 3]: A função agora é síncrona e usa a imagem Base64 diretamente
function gerarPDF(evento) {
  // A função 'carregarImagemBase64' foi removida pois era a fonte do erro.
  // Usamos 'evento.imagem' (que já é 'data:image/jpeg;base64,...') diretamente.
  
  const { jsPDF } = window.jspdf;

  const pdf = new jsPDF({
    orientation: "landscape",
    unit: "pt",
    format: "a4"
  });

  const largura = pdf.internal.pageSize.getWidth();
  const altura = pdf.internal.pageSize.getHeight();
  const azulMarinho = "#0a1a3b";

  pdf.setFillColor("#ffffff");
  pdf.rect(0, 0, largura, altura, "F");
  pdf.setFillColor(azulMarinho);
  pdf.rect(0, 0, largura, 90, "F");

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(30);
  pdf.setTextColor("#ffffff");
  pdf.text("INGRESSO OFICIAL – EVENZA", 40, 55);

  pdf.setDrawColor(azulMarinho);
  pdf.setLineWidth(4);
  pdf.roundedRect(30, 110, largura - 60, altura - 180, 20, 20);

  try {
    pdf.addImage(evento.imagem, "JPEG", 50, 140, 350, 220);
  } catch (e) {
    console.error("Erro ao adicionar imagem ao PDF:", e);
    // Se a imagem falhar (ex: string corrompida), o PDF ainda é gerado
  }

  pdf.setTextColor("#000000");
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(26);
  pdf.text("Informações do Evento", 430, 160);

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(18);
  pdf.text(`Evento: ${evento.titulo}`, 430, 210);
  pdf.text(`Data: ${evento.data}`, 430, 240);
  pdf.text("Ingresso Individual", 430, 270);

  pdf.setFillColor(azulMarinho);
  pdf.rect(0, altura - 70, largura, 70, "F");

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(16);
  pdf.setTextColor("#ffffff");
  pdf.text("Tenha um excelente evento!", 40, altura - 40);

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(12);
  pdf.text("© 2025 Evenza - Todos os direitos reservados.", 40, altura - 20);

  pdf.save(`Ingresso_${evento.titulo}.pdf`);
}


//-------------------------------------- INICIALIZAÇÃO E EVENTOS --------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  // 1. Configura o botão de Logout
  const btnLogout = document.getElementById("btn-logout");
  
  if (btnLogout) {
    btnLogout.addEventListener("click", () => {
      sessionStorage.removeItem("auth-token"); 
      window.location.href = "../index.html";  
    });
  }

  carregarIngressos();
});