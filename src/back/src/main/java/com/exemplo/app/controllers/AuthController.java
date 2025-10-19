package com.exemplo.app.controllers;

import com.exemplo.app.dto.LoginRequestDTO;
import com.exemplo.app.dto.RegisterRequestDTO;
import com.exemplo.app.dto.ResponseDTO;
import com.exemplo.app.infra.security.TokenService;
import com.exemplo.app.model.Usuario;
import com.exemplo.app.repositories.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.CrossOrigin;

import java.time.LocalDate;
import java.util.Optional;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AuthController {

    private final UsuarioRepository repository;
    private final PasswordEncoder passwordEncoder;
    private final TokenService tokenService;

    @PostMapping("/login")
    public ResponseEntity login(@RequestBody LoginRequestDTO body){
        Usuario usuario = this.repository.findByEmail(body.email()).orElseThrow(() -> new RuntimeException("Usuario nao encontrado"));
        if (passwordEncoder.matches(body.senha(), usuario.getSenhaHash())){
            String token = this.tokenService.generateToken(usuario);
            return ResponseEntity.ok(new ResponseDTO(usuario.getNomeCompleto(), token));
        }
        return ResponseEntity.badRequest().build();
    }

    @PostMapping("/register")
    public ResponseEntity register(@RequestBody RegisterRequestDTO body){
        Optional<Usuario> usuario = this.repository.findByEmail(body.email());

        if (usuario.isEmpty()){
            Usuario novoUsuario = new Usuario();
            String[] partes = body.nomeCompleto().trim().split(" ", 2);
            String nome = partes[0];
            String sobrenome = partes.length > 1 ? partes[1] : "";

            novoUsuario.setSenhaHash(passwordEncoder.encode(body.senha()));
            novoUsuario.setEmail(body.email());
            novoUsuario.setCpf(body.cpf());
            novoUsuario.setTelefone(body.telefone());
            novoUsuario.setDataNascimento(LocalDate.parse(body.dataNascimento()));
            novoUsuario.setNome(nome);
            novoUsuario.setSobrenome(sobrenome);
            novoUsuario.setSexo(body.sexo());

            this.repository.save(novoUsuario);

            String token = this.tokenService.generateToken(novoUsuario);
            return ResponseEntity.ok(new ResponseDTO(novoUsuario.getNomeCompleto(), token));
        }

        return ResponseEntity.badRequest().build();
    }
}
