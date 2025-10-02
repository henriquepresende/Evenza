function responderComentario(){

    $('.comentario-geral a').on('click', function(e){
        e.preventDefault();

        const comentarioDiv = $(this).closest('.comentario-geral'); // sobe até o bloco do comentário
        const tituloComentario = comentarioDiv.find('.header-comentario-geral h5').text();
        const textoComentario = comentarioDiv.find('> p').text();

        $('#label-resposta').remove();

        const labelRespostaInput = $(`
            <div id="label-resposta" class="p-2 mb-2" >
                <strong>${tituloComentario}</strong><span style="float:right; cursor:pointer;" id="cancelar-resposta">
                    <i class="fa-solid fa-xmark"></i>
                </span>
                <br>
                <span style="">${textoComentario}</span>
            </div>
        `);



        $('.comentario').before(labelRespostaInput);
    });

    $('#container-comentarios').on('click', '#cancelar-resposta', function () {
        $('#label-resposta').remove();
    });
}

function criarComentarioUsuario(){
    const inputEnviarComentario = $('#input-comentario');

    inputEnviarComentario.on('keydown', function(event){
    
        if(event.key === "Enter"){
            event.preventDefault();

            const comentarioNovo = inputEnviarComentario.val();

            const divComentarioUsuario = $('<div>').addClass('comentario-usuario');
            const divHeaderComentario = $('<div>').addClass('header-comentario-usuario');
            const tituloComentario = $('<h5>').text("Você");
            const horarioComentario = $('<p>').text("há 23 min")

            const dropupDiv = $('<div>').addClass('dropup-center dropup');
            const button = $('<button>').addClass('btn').attr({
                'type': 'button',
                'data-bs-toggle': 'dropdown',
                'aria-expanded': 'false'
            });
            const buttonIcon = $('<i>').addClass('fa-solid fa-ellipsis-vertical');
            button.append(buttonIcon);
            const dropdownMenu = $('<ul>').addClass('dropdown-menu');
            const itemEditar = $('<li>');
            const linkEditar = $('<a>').addClass('dropdown-item').attr('href', '#');
            const iconEditar = $('<i>').addClass('fa-solid fa-pen');
            linkEditar.append(iconEditar).append(' Editar Comentário'); 
            itemEditar.append(linkEditar);
            const itemExcluir = $('<li>');
            const linkExcluir = $('<a>').addClass('dropdown-item').attr('href', '#');
            const iconExcluir = $('<i>').addClass('fa-solid fa-trash');
            linkExcluir.append(iconExcluir).append(' Excluir Comentário');
            itemExcluir.append(linkExcluir);

            dropdownMenu.append(itemEditar,itemExcluir);
            dropupDiv.append(button, dropdownMenu);

            divHeaderComentario.append(tituloComentario,horarioComentario,dropupDiv)

            divComentarioUsuario.append(divHeaderComentario,comentarioNovo)
            $('#chat').append(divComentarioUsuario);
        }
            
    })
}


$(document).ready(function () {
    criarComentarioUsuario();
    responderComentario();
})