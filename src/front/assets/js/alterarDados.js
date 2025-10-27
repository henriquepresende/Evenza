const API_URL = 'http://localhost:8080';

// --- Executa quando a página carrega ---
document.addEventListener('DOMContentLoaded', () => {
  carregarFotoUsuario();
  setupUploadFoto();
  
  // A lógica do botão "Salvar" foi removida e será feita por outra pessoa.
});

async function carregarFotoUsuario() {
  // Usando 'sessionStorage' como no seu consultarUsuario.js
  const token = sessionStorage.getItem('auth-token'); 

  if (!token) {
    console.error('Token não encontrado. Faça login primeiro.');
    // Redireciona se não houver token, pois a página não pode funcionar.
    //window.location.href = 'login.html'; 
    return;
  }

  try {
    // Busca os dados do usuário logado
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

    // Preenche APENAS a foto de perfil
    if (usuario.fotoPerfil) {
      document.getElementById('img-perfil').src = usuario.fotoPerfil;
    }

  } catch (error) {
    console.error('Erro ao carregar dados do usuário:', error);
    // Não vamos mais alertar, para não interferir no trabalho da outra pessoa.
  }
}

/**
 * UPLOAD DE FOTO (PUT /usuarios/foto-perfil)
 * Configura os 'listeners' para o upload da foto.
 */
function setupUploadFoto() {
  const btnEditar = document.getElementById('btn-editar-foto');
  const inputFoto = document.getElementById('input-foto');

  if (btnEditar) {
      btnEditar.addEventListener('click', () => {
      inputFoto.click();
    });
  }

  if (inputFoto) {
      inputFoto.addEventListener('change', (event) => {
      const file = event.target.files[0];
      if (!file) {
        return
      }

      // Converte o arquivo para Base64
      const reader = new FileReader();
      reader.readAsDataURL(file);

      // Quando a conversão terminar...
      reader.onload = () => {
        const base64String = reader.result;
        // Envia a string Base64 para o backend
        enviarFotoParaBackend(base64String);
      };

      reader.onerror = (error) => {
        console.error('Erro ao ler o arquivo:', error);
        alert('Erro ao processar a imagem.');
      };
    });
  }
}

/**
 * Envia a foto (string Base64) para o backend.
 */
async function enviarFotoParaBackend(foto) {
  const token = sessionStorage.getItem('auth-token'); //
  if (!token) {
    console.error('Token não encontrado.');
    return;
  }

  // O body esperado pelo FotoPerfilRequestDTO
  const bodyPayload = {
    fotoBase64: foto 
  };

  try {
    const response = await fetch(`${API_URL}/usuarios/foto-perfil`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(bodyPayload)
    });

    if (response.ok) {
      document.getElementById('img-perfil').src = foto; 
      alert('Foto de perfil atualizada com sucesso!');
    } else {
      throw new Error('Falha ao atualizar a foto de perfil: ' + response.statusText);
    }
  } catch (error) {
    console.error('Erro ao enviar foto: ', error);
    alert(' Não foi possível atualizar sua foto.');
  }
}