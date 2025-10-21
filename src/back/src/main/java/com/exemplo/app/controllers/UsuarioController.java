package com.exemplo.app.controllers;

// --- Imports existentes ---
import com.exemplo.app.dto.FotoPerfilRequestDTO;
import com.exemplo.app.model.Usuario;
import com.exemplo.app.repositories.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

// --- Novos Imports ---
import com.exemplo.app.dto.UsuarioResponseDTO;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import java.time.format.DateTimeFormatter; // Para formatar a data

@RestController
@RequestMapping("/usuarios")
@RequiredArgsConstructor
public class UsuarioController {

    private final UsuarioRepository usuarioRepository;

    /**
     * NOVO MÉTODO: Retorna os dados do usuário autenticado (baseado no token).
     */
    @GetMapping("/me")
    public ResponseEntity<UsuarioResponseDTO> getMe(@AuthenticationPrincipal Usuario usuarioLogado) {

        UsuarioResponseDTO responseDTO = new UsuarioResponseDTO(
                usuarioLogado.getCodigoUsuario(),
                usuarioLogado.getNomeCompleto(),
                usuarioLogado.getEmail(),
                usuarioLogado.getTelefone(),
                usuarioLogado.getDataNascimento().toString(),
                usuarioLogado.getSexo(),
                usuarioLogado.getFotoPerfil()
        );

        return ResponseEntity.ok(responseDTO);
    }


    @PutMapping("/foto-perfil")
    public ResponseEntity<Void> atualizarFotoPerfil(@RequestBody FotoPerfilRequestDTO body, @AuthenticationPrincipal Usuario usuarioLogado) {

        usuarioLogado.setFotoPerfil(body.fotoBase64());
        usuarioRepository.save(usuarioLogado);

        return ResponseEntity.ok().build();
    }

}