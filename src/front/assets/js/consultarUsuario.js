const modalOverlay = document.getElementById('modalOverlay');

function abrirModal() {
  modalOverlay.style.display = 'flex';
}

function fecharModal() {
  modalOverlay.style.display = 'none';
}

async function confirmarExclusao() {
  const token = sessionStorage.getItem('auth-token');

  if (!token) {
    console.error('Token não encontrado. Não é possível excluir.');
    alert('Você não está logado. Faça login novamente.');
    //window.location.href = 'login.html';
    return;
  }

  try {
    const response = await fetch(`${API_URL}/usuarios/me`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (response.ok) {
      alert('Sua conta foi excluída com sucesso.');
      sessionStorage.clear();
      window.location.href = 'login.html';
    } else {
      const erroMsg = await response.text();
      console.error('Falha ao excluir a conta:', erroMsg);
      alert(`Não foi possível excluir sua conta: ${erroMsg}`);
    }
  } catch (error) {
    console.error('Erro de rede ao tentar excluir conta:', error);
    alert('Ocorreu um erro de conexão. O servidor parece estar offline.');
  } finally {
    fecharModal();
  }
}

function toggleSenha() {
  const senhaInput = document.getElementById('senha');
  const toggleIcon = document.querySelector('.toggle-senha i');

  if (senhaInput.type === 'password') {
    senhaInput.type = 'text';
    toggleIcon.className = 'fas fa-eye-slash';
  } else {
    senhaInput.type = 'password';
    toggleIcon.className = 'fas fa-eye';
  }
}

const API_URL = 'http://localhost:8080';

document.addEventListener('DOMContentLoaded', () => {
  carregarDadosUsuario();
  // Chamada para setupUploadFoto() foi REMOVIDA daqui
});

async function carregarDadosUsuario() {
  const token = sessionStorage.getItem('auth-token');

  if (!token) {
    console.error('Token não encontrado. Faça login primeiro.');
    // Redireciona para o login se não houver token
    //window.location.href = 'login.html'; 
    return;
  }

  try {
    const response = await fetch(`${API_URL}/usuarios/me`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
      }
    });

    if (!response.ok) {
      throw new Error('Falha ao buscar dados do usuário: ' + response.statusText);
    }

    const usuario = await response.json();

    document.getElementById('nome').value = usuario.nomeCompleto;
    document.getElementById('email').value = usuario.email;

    if (usuario.fotoPerfil) {
      document.getElementById('img-perfil').src = usuario.fotoPerfil;
    }
  } catch (error) {
    console.error('Erro ao carregar dados do usuário:', error);
    alert('Não foi possível carregar seus dados. Tente recarregar a página.');
  }
}