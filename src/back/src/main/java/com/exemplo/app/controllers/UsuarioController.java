package com.exemplo.app.controllers;

// --- Imports existentes ---
import com.exemplo.app.dto.AlterarSenhaDTO;
import com.exemplo.app.dto.FotoPerfilRequestDTO;
import com.exemplo.app.dto.UsuarioUpdateDTO;
import com.exemplo.app.model.Usuario;
import com.exemplo.app.repositories.UsuarioRepository;
import com.exemplo.app.services.UsuarioService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

// --- Novos Imports ---
import com.exemplo.app.dto.UsuarioResponseDTO;
import org.springframework.security.core.annotation.AuthenticationPrincipal;

@RestController
@RequestMapping("/usuarios")
@RequiredArgsConstructor
public class UsuarioController {

    private final UsuarioRepository usuarioRepository;
    private final UsuarioService usuarioService;

    @GetMapping("/me")
    public ResponseEntity<UsuarioResponseDTO> getMe(@AuthenticationPrincipal Usuario usuarioLogado) {

        UsuarioResponseDTO responseDTO = new UsuarioResponseDTO(
                usuarioLogado.getCodigoUsuario(),
                usuarioLogado.getNomeCompleto(),
                usuarioLogado.getEmail(),
                usuarioLogado.getCpf(),
                usuarioLogado.getTelefone(),
                usuarioLogado.getDataNascimento().toString(),
                usuarioLogado.getSexo(),
                usuarioLogado.getFotoPerfil()
        );

        return ResponseEntity.ok(responseDTO);
    }


    @PutMapping("/foto-perfil")
    public ResponseEntity<Void> atualizarFotoPerfil(@RequestBody FotoPerfilRequestDTO body, @AuthenticationPrincipal Usuario usuarioLogado) {
        usuarioService.atualizarFotoPerfil(usuarioLogado, body);
        return ResponseEntity.ok().build();
    }

    @PutMapping("/me")
    public ResponseEntity<?> alterarDadosUsuario (@AuthenticationPrincipal Usuario usuarioLogado, @RequestBody UsuarioUpdateDTO dto){
        try {
            Usuario usuarioAtualizado = usuarioService.alterarDadosUsuario(usuarioLogado,dto);
            return new ResponseEntity<>(usuarioAtualizado, HttpStatus.OK);
        } catch (IllegalArgumentException e){
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @DeleteMapping("/me")
    public ResponseEntity<?> deletarUsuario(@AuthenticationPrincipal Usuario usuarioLogado) {
        try {
            usuarioService.excluirUsuario(usuarioLogado);
            return ResponseEntity.noContent().build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Erro ao excluir usuário: " + e.getMessage());
        }
    }

    @PutMapping("/alterar-senha")
    public ResponseEntity<?> alterarSenha(@AuthenticationPrincipal Usuario usuarioLogado, @RequestBody AlterarSenhaDTO dto){
        try {
            usuarioService.alterarSenha(usuarioLogado,dto);
            return new ResponseEntity<>("Senha alterada com sucesso", HttpStatus.OK);
        }catch (IllegalArgumentException e){
            return new ResponseEntity<>(e.getMessage(),HttpStatus.BAD_REQUEST);
        }
    }
}