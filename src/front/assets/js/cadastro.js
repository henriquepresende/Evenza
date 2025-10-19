function exibirErro(mensagem, elemento) {
    let erro = $('<div>').addClass('mensagem-erro text-danger small').text(mensagem);
    elemento.closest('.form-group').append(erro);
}

function validarCadastro() {
    let nome = $('input[name="nome"]').val().trim();
    let cpf = $('input[name="cpf"]').val().trim();
    let email = $('input[name="email"]').val().trim();
    let senha = $('input[name="senha"]').val().trim();
    let sexo = $('select[name="sexo"]').val();
    let dataNascimento = $('input[name="dataNascimento"]').val();
    let telefone = $('input[name="telefone"]').val().trim();

    let formularioValido = true;
    $('.mensagem-erro').remove();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const cpfRegex = /^\d{11}$/;
    const telefoneRegex = /^\d{10,11}$/;

    if (nome === '') {
        exibirErro('O nome é obrigatório.', $('input[name="nome"]'));
        formularioValido = false;
    }

    if (!cpfRegex.test(cpf)) {
        exibirErro('Digite um CPF válido (11 dígitos).', $('input[name="cpf"]'));
        formularioValido = false;
    }

    if (!emailRegex.test(email)) {
        exibirErro('Por favor, insira um e-mail válido.', $('input[name="email"]'));
        formularioValido = false;
    }

    if (sexo === '') {
        exibirErro('Selecione o sexo.', $('select[name="sexo"]'));
        formularioValido = false;
    }

    if (dataNascimento === '') {
        exibirErro('Informe sua data de nascimento.', $('input[name="dataNascimento"]'));
        formularioValido = false;
    }

    if (!telefoneRegex.test(telefone)) {
        exibirErro('Informe um telefone válido (10 ou 11 dígitos).', $('input[name="telefone"]'));
        formularioValido = false;
    }

    if (formularioValido) {
        alert('Cadastro válido! Pronto para enviar.');
    }
}


function adicionarLogoSuperiorDireita(main) {
    let containerLogo = $('<div>').attr('id', 'logo-superior-direita');
    let logoEvenza = $('<img>').attr('src', '../assets/img/LogoEvenza2.png').addClass('img-fluid');
    containerLogo.append(logoEvenza);
    return containerLogo
}

function formatarInput(nome, placeholder, type = 'text', icon = '') {
    let divContainer = $('<div>').addClass('form-group mb-3');
    let divInput = $('<div>').addClass('input-group');
    if (icon) {
        let spanIcone = $('<span>').addClass('input-group-text').html(icon);
        divInput.append(spanIcone);
    }
    let input = $('<input>').attr({
        type: type,
        name: nome,
        class: 'form-control',
        placeholder: placeholder
    });
    divInput.append(input);
    return divContainer.append(divInput);
}

function formatarSelectSexo() {
    let divContainer = $('<div>').addClass('form-group mb-3');
    let divInput = $('<div>').addClass('input-group');
    let spanIcone = $('<span>').addClass('input-group-text').html('<i class="fas fa-venus-mars"></i>');
    let select = $('<select>').attr({
        name: 'sexo',
        class: 'form-control'
    }).append(
        $('<option>').attr('value', '').text('Selecione o sexo'),
        $('<option>').attr('value', 'M').text('Masculino'),
        $('<option>').attr('value', 'F').text('Feminino'),
        $('<option>').attr('value', 'O').text('Outro')
    );
    divInput.append(spanIcone, select);
    return divContainer.append(divInput);
}

function formatarBotaoCadastrar() {
    let divBotao = $('<div>').addClass('d-grid gap-2 col-3 mx-auto');
    let botao = $('<button>').attr({
        type: 'submit',
        class: 'btn btn-primary btn-lg'
    }).text('CADASTRAR');
    return divBotao.append(botao);
}

function carregarCampoCadastro(main) {
    let divPrincipal = $('<div>').attr('id', 'container-login');

    let form = $('<form>').attr('novalidate', 'novalidate').on('submit', function (event) {
        event.preventDefault();
        validarCadastro();
    });

    let divNome = formatarInput('nome', 'NOME', 'text', '<i class="fas fa-user"></i>');
    let divCpf = formatarInput('cpf', 'CPF (somente números)', 'text', '<i class="fas fa-id-card"></i>');
    let divEmail = formatarInput('email', 'EMAIL', 'email', '<i class="fas fa-envelope"></i>');
    let divSenha = formatarInput('senha','Senha','password', '<i class="fa-solid fa-lock"></i>' )
    let divSexo = formatarSelectSexo();
    let divDataNascimento = formatarInput('dataNascimento', 'DATA DE NASCIMENTO', 'date', '<i class="fas fa-calendar"></i>');
    let divTelefone = formatarInput('telefone', 'TELEFONE (DDD + número)', 'text', '<i class="fas fa-phone"></i>');
    let divBotao = formatarBotaoCadastrar();

    form.append(divNome, divEmail, divSenha, divCpf, divSexo, divDataNascimento, divTelefone, divBotao);
    divPrincipal.append(adicionarLogoSuperiorDireita,form);
    main.append(divPrincipal);
}

function carregarImagemLateral(main) {
    let divPrincipal = $('<div>').attr('id', 'imagem-lateral');

    let textoSobreImagem = $('<div>').attr('id', 'texto-sobre-imagem');
    let titulo = $('<h1>').text('Crie sua Conta!');
    let subTitulo = $('<h2>').text('Preencha seus dados para se cadastrar');

    textoSobreImagem.append(titulo, subTitulo);
    divPrincipal.append(textoSobreImagem);
    main.append(divPrincipal);
}

function carregarPaginaCadastro() {
    if ($('main').hasClass('tela-login')) {
        let main = $('.tela-login').empty();

        carregarImagemLateral(main);
        carregarCampoCadastro(main);
    }
}

$(document).ready(function () {
    carregarPaginaCadastro();
});

// INTEGRACAO PARTE DAVI

// URL para o endpoint de registro (Seu Back-end Java)
const API_URL_REGISTER = 'http://localhost:8080/auth/register';

// Função para exibir mensagens de erro nos campos
function exibirErro(mensagem, elemento) {
    let erro = $('<div>').addClass('mensagem-erro text-danger small').text(mensagem);
    elemento.closest('.form-group').append(erro);
}

// *** FUNÇÃO PRINCIPAL: VALIDAÇÃO E ENVIO DE DADOS (AGORA É ASSÍNCRONA) ***
async function validarCadastro(event) {
    // 1. Previne o recarregamento da página e coleta os dados
    event.preventDefault();

    let nome = $('input[name="nome"]').val().trim();
    let cpf = $('input[name="cpf"]').val().trim();
    let email = $('input[name="email"]').val().trim();
    let senha = $('input[name="senha"]').val().trim(); // Seu back-end chama de 'senhaHash' no DTO, mas a variável é 'senha'
    let sexo = $('select[name="sexo"]').val();
    let dataNascimento = $('input[name="dataNascimento"]').val();
    let telefone = $('input[name="telefone"]').val().trim();

    let formularioValido = true;
    $('.mensagem-erro').remove();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const cpfRegex = /^\d{11}$/;
    const telefoneRegex = /^\d{10,11}$/;

    // 2. Validações de Formulário
    if (nome === '') {
        exibirErro('O nome é obrigatório.', $('input[name="nome"]'));
        formularioValido = false;
    }
    if (!cpfRegex.test(cpf)) {
        exibirErro('Digite um CPF válido (11 dígitos).', $('input[name="cpf"]'));
        formularioValido = false;
    }
    if (!emailRegex.test(email)) {
        exibirErro('Por favor, insira um e-mail válido.', $('input[name="email"]'));
        formularioValido = false;
    }
    if (sexo === '') {
        exibirErro('Selecione o sexo.', $('select[name="sexo"]'));
        formularioValido = false;
    }
    if (dataNascimento === '') {
        exibirErro('Informe sua data de nascimento.', $('input[name="dataNascimento"]'));
        formularioValido = false;
    }
    if (!telefoneRegex.test(telefone)) {
        exibirErro('Informe um telefone válido (10 ou 11 dígitos).', $('input[name="telefone"]'));
        formularioValido = false;
    }

    // 3. ENVIO PARA O BACK-END SOMENTE SE FOR VÁLIDO
    if (formularioValido) {
        // Objeto DTO que o seu Spring Boot espera!
        const dadosUsuario = {
            // Os nomes das chaves (nome, cpf, email, etc.) DEVEM bater com os campos do seu DTO de registro no Java
            nome: nome,
            cpf: cpf,
            email: email,
            senhaHash: senha, // Seu DTO deve ter um campo 'senhaHash'
            sexo: sexo,
            dataNascimento: dataNascimento,
            telefone: telefone
        };

        try {
            const response = await fetch(API_URL_REGISTER, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(dadosUsuario),
            });

            const data = await response.json();

            if (response.ok) {
                // Sucesso!
                alert('Cadastro realizado com sucesso! Faça login.');
                console.log('Sucesso na resposta do Back-end:', data);
                // window.location.href = 'login.html'; // Descomente para redirecionar
            } else {
                // Erro do servidor (ex: 409 Conflict - CPF/Email já cadastrado)
                console.error('Erro no cadastro:', data);
                alert(`Erro ao cadastrar: ${data.message || 'Verifique se o CPF/Email já está cadastrado.'}`);
            }
        } catch (error) {
            // Erro de rede (CORS ou servidor Java desligado)
            console.error('Falha de comunicação:', error);
            alert('Falha ao conectar com o back-end. Verifique se o servidor Java está rodando.');
        }
    }
}

// *** FUNÇÕES DE CONSTRUÇÃO DE HTML (SEM ALTERAÇÕES) ***

function adicionarLogoSuperiorDireita() {
    let containerLogo = $('<div>').attr('id', 'logo-superior-direita');
    let logoEvenza = $('<img>').attr('src', '../assets/img/LogoEvenza2.png').addClass('img-fluid');
    containerLogo.append(logoEvenza);
    return containerLogo
}

function formatarInput(nome, placeholder, type = 'text', icon = '') {
    let divContainer = $('<div>').addClass('form-group mb-3');
    let divInput = $('<div>').addClass('input-group');
    if (icon) {
        let spanIcone = $('<span>').addClass('input-group-text').html(icon);
        divInput.append(spanIcone);
    }
    let input = $('<input>').attr({
        type: type,
        name: nome,
        class: 'form-control',
        placeholder: placeholder
    });
    divInput.append(input);
    return divContainer.append(divInput);
}

function formatarSelectSexo() {
    let divContainer = $('<div>').addClass('form-group mb-3');
    let divInput = $('<div>').addClass('input-group');
    let spanIcone = $('<span>').addClass('input-group-text').html('<i class="fas fa-venus-mars"></i>');
    let select = $('<select>').attr({
        name: 'sexo',
        class: 'form-control'
    }).append(
        $('<option>').attr('value', '').text('Selecione o sexo'),
        $('<option>').attr('value', 'M').text('Masculino'),
        $('<option>').attr('value', 'F').text('Feminino'),
        $('<option>').attr('value', 'O').text('Outro')
    );
    divInput.append(spanIcone, select);
    return divContainer.append(divInput);
}

function formatarBotaoCadastrar() {
    let divBotao = $('<div>').addClass('d-grid gap-2 col-3 mx-auto');
    let botao = $('<button>').attr({
        type: 'submit',
        class: 'btn btn-primary btn-lg'
    }).text('CADASTRAR');
    return divBotao.append(botao);
}

function carregarCampoCadastro(main) {
    let divPrincipal = $('<div>').attr('id', 'container-login');

    // Liga o evento submit do formulário à função de validação e envio
    let form = $('<form>').attr('novalidate', 'novalidate').on('submit', validarCadastro);

    let divNome = formatarInput('nome', 'NOME', 'text', '<i class="fas fa-user"></i>');
    let divCpf = formatarInput('cpf', 'CPF (somente números)', 'text', '<i class="fas fa-id-card"></i>');
    let divEmail = formatarInput('email', 'EMAIL', 'email', '<i class="fas fa-envelope"></i>');
    let divSenha = formatarInput('senha','Senha','password', '<i class="fa-solid fa-lock"></i>' )
    let divSexo = formatarSelectSexo();
    let divDataNascimento = formatarInput('dataNascimento', 'DATA DE NASCIMENTO', 'date', '<i class="fas fa-calendar"></i>');
    let divTelefone = formatarInput('telefone', 'TELEFONE (DDD + número)', 'text', '<i class="fas fa-phone"></i>');
    let divBotao = formatarBotaoCadastrar();

    form.append(divNome, divEmail, divSenha, divCpf, divSexo, divDataNascimento, divTelefone, divBotao);

    // *** CORREÇÃO AQUI: Chamando a função para anexar o resultado ***
    divPrincipal.append(adicionarLogoSuperiorDireita(), form);

    main.append(divPrincipal);
}

function carregarImagemLateral(main) {
    let divPrincipal = $('<div>').attr('id', 'imagem-lateral');

    let textoSobreImagem = $('<div>').attr('id', 'texto-sobre-imagem');
    let titulo = $('<h1>').text('Crie sua Conta!');
    let subTitulo = $('<h2>').text('Preencha seus dados para se cadastrar');

    textoSobreImagem.append(titulo, subTitulo);
    divPrincipal.append(textoSobreImagem);
    main.append(divPrincipal);
}

function carregarPaginaCadastro() {
    if ($('main').hasClass('tela-login')) {
        let main = $('.tela-login').empty();

        carregarImagemLateral(main);
        carregarCampoCadastro(main);
    }
}

$(document).ready(function () {
    carregarPaginaCadastro();
});