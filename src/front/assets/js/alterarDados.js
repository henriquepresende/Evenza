const API_URL = 'http://localhost:8080';

function configurarTodasAsMascaras() {

  VMasker($('#cpf')).maskPattern('999.999.999-99');

  VMasker($('#telefone')).maskPattern('(99) 99999-9999');

}

function removerMascara(valor) {
  // Remove todos os caracteres que não são dígitos (0-9)
  return valor.replace(/\D/g, '');
}


document.addEventListener('DOMContentLoaded', () => {
  carregarDadosUsuario();
  setupUploadFoto();

  const btnSalvar = document.getElementById('salvar');
  if (btnSalvar) {
    btnSalvar.addEventListener('click', atualizarDadosUsuario);
  }

  const btnLogout = document.getElementById("btn-logout");
  
  if (btnLogout) {
    btnLogout.addEventListener("click", () => {
      // Remove o token de autenticação
      sessionStorage.removeItem('auth-token');
      
      // Redireciona para a tela inicial
      window.location.href = "../index.html";
    });
  }
});


async function carregarDadosUsuario() {
  const token = sessionStorage.getItem('auth-token');
  if (!token) {
    console.error('Token não encontrado. Faça login primeiro.');
    return;
  }

  try {
    const response = await fetch(`${API_URL}/usuarios/me`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (!response.ok) {
      throw new Error('Falha ao buscar dados do usuário.');
    }

    const usuario = await response.json();


    document.getElementById('nome').value = usuario.nomeCompleto || '';
    document.getElementById('nascimento').value = usuario.dataNascimento || '';
    document.getElementById('cpf').value = usuario.cpf || '';
    console.log(usuario.cpf)
    document.getElementById('sexo').value = usuario.sexo || '';
    document.getElementById('telefone').value = usuario.telefone || '';
    document.getElementById('email').value = usuario.email || '';

    configurarTodasAsMascaras();

    if (usuario.fotoPerfil) {
      document.getElementById('img-perfil').src = usuario.fotoPerfil;
    }

  } catch (error) {
    console.error('Erro ao carregar dados do usuário:', error);
    alert('Não foi possível carregar seus dados. Tente novamente mais tarde.');
  }
}


async function atualizarDadosUsuario() {
  const token = sessionStorage.getItem('auth-token');
  if (!token) {
    alert('Sessão expirada. Faça login novamente.');
    return;
  }


  const nomeCompleto = document.getElementById('nome').value.trim();
  const dataNascimento = document.getElementById('nascimento').value;
  const sexo = document.getElementById('sexo').value;
  const telefoneInput = document.getElementById('telefone').value;
  const telefone = removerMascara(telefoneInput);
  const email = document.getElementById('email').value.trim();

  if (!nomeCompleto || !email) {
    alert('Nome e e-mail são obrigatórios.');
    return;
  }

  const bodyPayload = {
    nomeCompleto,
    dataNascimento,
    sexo,
    telefone,
    email
  };

  try {
    const response = await fetch(`${API_URL}/usuarios/me`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(bodyPayload)
    });

    if (response.ok) {
      alert('Dados atualizados com sucesso!');
    } else {
      const errText = await response.text();
      throw new Error(`Falha ao atualizar: ${errText}`);
    }

  } catch (error) {
    console.error('Erro ao atualizar dados:', error);
    alert('Erro ao atualizar dados. Verifique os campos e tente novamente.');
  }
}


function setupUploadFoto() {
  const btnEditar = document.getElementById('btn-editar-foto');
  const inputFoto = document.getElementById('input-foto');

  if (btnEditar) {
    btnEditar.addEventListener('click', () => inputFoto.click());
  }

  if (inputFoto) {
    inputFoto.addEventListener('change', (event) => {
      const file = event.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.readAsDataURL(file);

      reader.onload = () => enviarFotoParaBackend(reader.result);
      reader.onerror = (error) => {
        console.error('Erro ao ler o arquivo:', error);
        alert('Erro ao processar a imagem.');
      };
    });
  }
}


async function enviarFotoParaBackend(foto) {
  const token = sessionStorage.getItem('auth-token');
  if (!token) {
    console.error('Token não encontrado.');
    return;
  }

  const bodyPayload = { fotoBase64: foto };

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
    alert('Não foi possível atualizar sua foto.');
  }
}
