document.addEventListener("DOMContentLoaded", async () => {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  if (!id) {
    alert("Evento não encontrado!");
    return;
  }

  try {
    const response = await fetch(`http://localhost:8080/eventos/${id}`);
    if (!response.ok) throw new Error("Erro ao buscar o evento");

    const evento = await response.json(); // Este é o seu EventoResponseDTO

    document.getElementById("nomeEvento").textContent = evento.nomeEvent || '';
    document.getElementById("bannerEvento").src = evento.bannerEvent || '';
    document.getElementById("localizacaoEvento").textContent = evento.nomeLocalEvent || 'Local a definir';

    const descEl = document.getElementById("detalhesDoEvento");
    if (descEl) {
      descEl.innerHTML = evento.descricaoEvent || 'Sem descrição.';
    }

    if (evento.inicioEvento) {
      const dataHora = new Date(evento.inicioEvento);

      const formatadorData = new Intl.DateTimeFormat('pt-BR', {
        day: '2-digit', month: '2-digit', year: 'numeric'
      });
      const formatadorHora = new Intl.DateTimeFormat('pt-BR', {
        hour: '2-digit', minute: '2-digit'
      });
      const formatadorDiaSemana = new Intl.DateTimeFormat('pt-BR', {
        weekday: 'long'
      });
      
      const diaFormatado = formatadorDiaSemana.format(dataHora);

      document.getElementById("dataEvento").textContent = formatadorData.format(dataHora);
      document.getElementById("horaEvento").textContent = formatadorHora.format(dataHora) + 'h';
      
      const diaSemanaEl = document.getElementById("diaSemana");
      if(diaSemanaEl) {
         diaSemanaEl.textContent = diaFormatado.charAt(0).toUpperCase() + diaFormatado.slice(1);
      }
    }

    const valorIngressoEl = document.getElementById("valorIngresso");
    const tipoIngressoEl = document.getElementById("tipoIngresso");

    if (evento.listaIngressos && evento.listaIngressos.length > 0) {
      const primeiroIngresso = evento.listaIngressos[0];

      if (valorIngressoEl && primeiroIngresso.valorIngr !== undefined) {
        valorIngressoEl.textContent = `R$ ${primeiroIngresso.valorIngr.toFixed(2)}`;
      } else {
         valorIngressoEl.textContent = "Gratuito"; 
      }

      if (tipoIngressoEl) {
        tipoIngressoEl.textContent = primeiroIngresso.nomeIngr;
      }

    } else {
      if (valorIngressoEl) valorIngressoEl.textContent = "Gratuito";
      if (tipoIngressoEl) tipoIngressoEl.textContent = "Ingressos não disponíveis";
    }

  } catch (error) {
    console.error(error);
    alert("Erro ao carregar os dados do evento");
  }
});
