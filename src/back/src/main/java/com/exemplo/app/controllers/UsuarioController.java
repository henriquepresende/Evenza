package com.exemplo.app.controllers;

import com.exemplo.app.dto.FotoPerfilRequestDTO;
import com.exemplo.app.model.Usuario;
import com.exemplo.app.repositories.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/usuarios")
@RequiredArgsConstructor
public class UsuarioController {

    private final UsuarioRepository usuarioRepository;

    @PutMapping("/foto-perfil")
    public ResponseEntity<Void> atualizarFotoPerfil(@RequestBody FotoPerfilRequestDTO body, Authentication authentication) {

        UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        String emailUsuarioAutenticado = userDetails.getUsername();


        Usuario usuario = usuarioRepository.findByEmail(emailUsuarioAutenticado)
                .orElseThrow(() -> new RuntimeException("Usuário não encontrado"));

        usuario.setFotoPerfil(body.fotoBase64());

        usuarioRepository.save(usuario);

        return ResponseEntity.ok().build();
    }

    @GetMapping("/email/{email}")
    public ResponseEntity<Usuario> buscarUsuarioPorEmail(@PathVariable String email) {
        return usuarioRepository.findByEmail(email)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}