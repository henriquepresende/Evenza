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

    const evento = await response.json();

    document.getElementById("nomeEvento").textContent = evento.nomeEvento;
    document.getElementById("detalhesDoEvento").textContent = evento.detalhesDoEvento;
    document.getElementById("valorIngresso").textContent = `R$ ${evento.valorIngresso.toFixed(2)}`;
    document.getElementById("localizacaoEvento").textContent = evento.localizacaoEvento;
    document.getElementById("dataEvento").textContent = evento.dataEvento;
    document.getElementById("horaEvento").textContent = evento.horaEvento;
    document.getElementById("diaSemana").textContent = evento.diaSemana;
    document.getElementById("tipoIngresso").textContent = evento.tipoIngresso;
    document.getElementById("bannerEvento").src = evento.bannerEvento;
  } catch (error) {
    console.error(error);
    alert("Erro ao carregar os dados do evento");
  }
});
