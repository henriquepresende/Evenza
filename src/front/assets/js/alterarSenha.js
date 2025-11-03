<<<<<<< HEAD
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
=======
const API_URL = 'http://localhost:8080';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Encontra o botão e anexa a função de salvar
  const btnSalvar = document.getElementById("salvar");
  if (btnSalvar) {
    btnSalvar.addEventListener("click", alterarSenhaUsuario);
  }
});


async function alterarSenhaUsuario() {
  const token = sessionStorage.getItem('auth-token');

  if (!token) {
    //window.location.href = "login.html"
    return;
  }

  // 2. Coleta os valores dos campos (agora apenas dois)
  const senhaAtual = document.querySelector('input[placeholder="Senha Atual"]').value;
  console.log(senhaAtual);
  const novaSenha = document.querySelector('input[placeholder="Nova Senha"]').value;
  console.log(novaSenha);


  // 3. Validação básica (agora apenas preenchimento)
  if (!senhaAtual || !novaSenha) {
    return;
  }


  // Validação de segurança básica: Nova senha deve ser diferente da atual
  if (senhaAtual === novaSenha) {
    return;
  }

  // 4. Cria o payload DTO
  const bodyPayload = {
    senhaAtual: senhaAtual,
    novaSenha: novaSenha
  };

  try {
    // 5. Faz a requisição PUT para o back-end
    const response = await fetch(`${API_URL}/usuarios/alterar-senha`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        // ANEXA o token JWT ao cabeçalho
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify(bodyPayload)
    });

    if (response.ok) {
      alert("Senha alterada com sucesso!");
      document.querySelector('input[placeholder="Senha Atual"]').value = '';
      document.querySelector('input[placeholder="Nova Senha"]').value = '';

    } else {
      const errorMsg = await response.text();
    }
  } catch (error) {
    console.error("Erro na requisição:", error);
  }
}
>>>>>>> develop
