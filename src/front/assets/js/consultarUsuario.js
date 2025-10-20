  const modalOverlay = document.getElementById('modalOverlay');

  function abrirModal() {
    modalOverlay.style.display = 'flex';
  }

  function fecharModal() {
    modalOverlay.style.display = 'none';
  }

  function confirmarExclusao() {
    alert("Conta excluída (aqui depois vai a lógica com JSON)");
    fecharModal();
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
    setupUploadFoto();
  });

  async function carregarDadosUsuario() {
    const token = localStorage.getItem('token');
    const email = localStorage.getItem('email');

    if (!token || !email) {
      console.error('Token ou email não encontrados. Faça login primeiro.');
      window.location.href = '/login.html';
      return;
    }

    try {
      const response = await fetch(`${API_URL}/usuarios/email/${email}`, {
        method: 'GET',
        headers: {
          authorization: `Bearer ${token}`,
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

  function setupUploadFoto() {
    const btnEditar = document.getElementById('btn-editar-foto');
    const inputFoto = document.getElementById('input-foto');

    btnEditar.addEventListener('click', () => {
      inputFoto.click();
    });

    inputFoto.addEventListener('change', (event) => {
      const file = event.target.files[0];
      if (!file){
        return
      }

      const reader = new FileReader();
      reader.readAsDataURL(file);

      reader.onload = () => {
        const base64String = reader.result;
        enviarFotoParaBackend(base64String);
      };

      reader.onerror = (error) => {
        console.error('Erro ao ler o arquivo:', error);
        alert('Erro ao processar a imagem.');
      };
    });
  }
  
  async function enviarFotoParaBackend(foto) {
    const token = localStorage.getItem('token');
    if (!token) {
      console.error('Token não encontrado.');
      return;
    }

    const bodyPayload = {
      fotoBase64: fotoBase64
    };

    try {
      const response = await fetch(`${API_URL}/usuarios/foto-perfil`, {
        method: 'PUT', 
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
      });

      if (response.ok) {
        document.getElementById('img-perfil').src = fotoBase64;
        alert('Foto de perfil atualizada com sucesso!');
      } else {
        throw new Error('Falha ao atualizar a foto de perfil: ' + response.statusText);
      }

    } catch (error) {
      console.error('Erro ao enviar foto: ', error);
      alert(' Não foi possível atualizar sua foto.');
    }
  }
    
