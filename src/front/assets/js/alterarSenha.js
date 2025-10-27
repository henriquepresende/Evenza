<script>
  document.getElementById("salvar").addEventListener("click", async function () {
    const senhaAtual = document.querySelector('input[placeholder="Senha Atual"]').value;
    const novaSenha = document.querySelector('input[placeholder="Nova Senha"]').value;
    const confirmarSenha = document.querySelector('input[placeholder="Confirmar Nova Senha"]').value;

    // Validação básica
    if (!senhaAtual || !novaSenha || !confirmarSenha) {
      alert("Por favor, preencha todos os campos.");
      return;
    }

    if (novaSenha !== confirmarSenha) {
      alert("As senhas não coincidem.");
      return;
    }

    try {
      // Faz a requisição PUT para o back-end
      const response = await fetch("/usuarios/alterar-senha", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          // Adicione o token se o sistema usa autenticação JWT:
          // "Authorization": "Bearer " + localStorage.getItem("token")
        },
        body: JSON.stringify({
          senhaAtual: senhaAtual,
          novaSenha: novaSenha
        })
      });

      if (response.ok) {
        alert("Senha alterada com sucesso!");
      } else {
        const errorMsg = await response.text();
        alert("Erro ao alterar senha: " + errorMsg);
      }
    } catch (error) {
      console.error("Erro na requisição:", error);
      alert("Erro de conexão com o servidor.");
    }
  });
</script>
