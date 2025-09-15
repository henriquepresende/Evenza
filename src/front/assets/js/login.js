function exibirErro(mensagem, elemento) {
    let erro = $('<div>').addClass('mensagem-erro').text(mensagem);
    elemento.closest('.form-group').append(erro);
}

function validarLoginESenha(){
    let email = $('input[type="email"]').val().trim();
    let senha = $('input[type="password"]').val();

    let formularioValido = true;
    $('.mensagem-erro').remove();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === '') {
        exibirErro('O campo de e-mail não pode ficar vazio.', $('input[type="email"]'));
        formularioValido = false;
    } else if (!emailRegex.test(email)) {
        exibirErro('Por favor, insira um e-mail válido.', $('input[type="email"]'));
        formularioValido = false;
    }

    if (senha.length < 8) {
        exibirErro('A senha deve ter no mínimo 8 caracteres.', $('input[type="password"]'));
        formularioValido = false;
    }

    if (formularioValido) {
        alert('Formulário válido! Pronto para enviar.');
    }
}

function formatarBotaoEntrar(){
    let divBotao = $('<div>').addClass('d-grid gap-2 col-3 mx-auto');
    let botaoLogin = $('<button>').attr({
        type: 'submit',
        class: 'btn btn-primary btn-lg'
    }).text('ENTRAR');
    return divBotao.append(botaoLogin)
}

function formatarTextoNaoCadastrado(){
    let divNaoCadastrado = $('<div>').attr('id', 'nao-cadastrado').addClass('mt-4 text-center');
    let paragrafo = $('<p>').addClass('mb-0');
    let texto1 = 'Não é cadastrado? ';
    let br = $('<br>');
    let texto2 = 'Crie sua conta ';
    let linkAqui = $('<a>').attr('href', '#').text('aqui');
    paragrafo.text(texto1).append(br).append(texto2).append(linkAqui);
    return divNaoCadastrado.append(paragrafo);
}

function formatarContainerLogo(){
    let containerLogo = $('<div>').attr('id', 'container-superior-login');
    let logoEvenza = $('<img>').attr('src', '../assets/img/LogoEvenza2.png');
    let slogan = $('<p>').text('Solução em Eventos')
    return containerLogo.append(logoEvenza, slogan);
}

function formatarInputLogin(){
    let divContainer = $('<div>').addClass('form-group mb-3');
    let divInput = $('<div>').addClass('input-group');
    let spanIconeEmail = $('<span>').addClass('input-group-text').html('<i class="fas fa-user"></i>');
    let inputEmail = $('<input>').attr({
        type: 'email',
        class: 'form-control',
        placeholder: 'EMAIL'
    });
    divInput.append(spanIconeEmail, inputEmail);
    return divContainer.append(divInput);
}

function formatarInputSenha(){
    let divContainer = $('<div>').addClass('form-group mb-5');
    let divInput = $('<div>').addClass('input-group');
    let spanIconeSenha = $('<span>').addClass('input-group-text').html('<i class="fas fa-lock"></i>');
    let inputSenha = $('<input>').attr({
        type: 'password',
        class: 'form-control',
        placeholder: 'SENHA'
    });
    divInput.append(spanIconeSenha, inputSenha);
    return divContainer.append(divInput);
}

function carregarCampoLogin(main) {
    let divPrincipal = $('<div>').attr('id', 'container-login');

    let containerLogo = formatarContainerLogo();

    let form = $('<form>').attr('novalidate', 'novalidate').on('submit',function(event){
        event.preventDefault();
        validarLoginESenha();
    });

    let divPrimeiroInput = formatarInputLogin();
    let divSegundoInput = formatarInputSenha();
    let divBotao = formatarBotaoEntrar();
    let divNaoCadastrado = formatarTextoNaoCadastrado();

    form.append(divPrimeiroInput,divSegundoInput,divBotao,divNaoCadastrado);
    divPrincipal.append(containerLogo,form);
    main.append(divPrincipal);
}

function carregarImagemLateral(main) {
    let divPrincipal = $('<div>').attr('id', 'imagem-lateral'); 7

    let textoSobreImagem = $('<div>').attr('id', 'texto-sobre-imagem');
    let titulo = $('<h1>').text('Bem-Vindo de Volta!');
    let br = $('<br>');
    let subTitulo = $('<h2>').text('Acesse sua conta agora mesmo');
    textoSobreImagem.append(titulo, br, subTitulo);

    let pelicula = $('<div>').attr('id', 'pelicula');
    let imagem = $('<img>').attr('src', '../assets/img/imagemLoginVertical.jpg');

    divPrincipal.append(textoSobreImagem, pelicula, imagem);
    main.append(divPrincipal);
}

function carregarPaginaLogin() {
    if ($('main').hasClass('tela-login')) {
        let main = $('.tela-login').empty();
        carregarImagemLateral(main);
        carregarCampoLogin(main);
    }
}

$(document).ready(function () {
    carregarPaginaLogin()
})