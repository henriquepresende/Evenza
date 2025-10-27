const API_URL = 'http://localhost:8080'; // Constante para a base da URL

document.addEventListener('DOMContentLoaded', () => {
    // 1. Encontra o botão e anexa a função de salvar
    const btnSalvar = document.getElementById("salvar");
    if (btnSalvar) {
        btnSalvar.addEventListener("click", alterarSenhaUsuario);
    }
});


async function alterarSenhaUsuario() {
    // Busca o token do sessionStorage (padrão que você usa)
    const token = sessionStorage.getItem('auth-token');
    
    if (!token) {
        alert("Sessão expirada. Por favor, faça login novamente.");
        return;
    }

    // 2. Coleta os valores dos campos (agora apenas dois)
    const senhaAtual = document.querySelector('input[placeholder="Senha Atual"]').value;
    console.log(senhaAtual);
    const novaSenha = document.querySelector('input[placeholder="Nova Senha"]').value;
    console.log(novaSenha);
    
    // **Observação:** O HTML original tem a estrutura para 'Senha Atual' e 'Nova Senha'.
    // Removida a coleta do 'Confirmar Nova Senha'.

    // 3. Validação básica (agora apenas preenchimento)
    if (!senhaAtual || !novaSenha) {
        alert("Por favor, preencha todos os campos.");
        return;
    }

    // Removida a validação: if (novaSenha !== confirmarSenha)

    // Validação de segurança básica: Nova senha deve ser diferente da atual
    if (senhaAtual === novaSenha) {
        alert("A nova senha deve ser diferente da senha atual.");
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
            // Limpa os campos após o sucesso
            document.querySelector('input[placeholder="Senha Atual"]').value = '';
            document.querySelector('input[placeholder="Nova Senha"]').value = '';
            
        } else {
            // Se o backend retornou um erro (ex: Senha atual incorreta, que é tratada no seu UsuarioService)
            const errorMsg = await response.text();
            alert("Erro ao alterar senha: " + errorMsg);
        }
    } catch (error) {
        console.error("Erro na requisição:", error);
        alert("Erro de conexão com o servidor.");
    }
}