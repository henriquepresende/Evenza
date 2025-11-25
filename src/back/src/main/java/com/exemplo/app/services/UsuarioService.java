package com.exemplo.app.services;


import com.exemplo.app.dto.usuarioDTOs.AlterarSenhaDTO;
import com.exemplo.app.dto.usuarioDTOs.FotoPerfilRequestDTO;
import com.exemplo.app.dto.usuarioDTOs.LoginRequestDTO;
import com.exemplo.app.dto.usuarioDTOs.RegisterRequestDTO;
import com.exemplo.app.dto.usuarioDTOs.UsuarioUpdateDTO;
import com.exemplo.app.model.Usuario;
import com.exemplo.app.repositories.UsuarioRepository;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.Optional;

@AllArgsConstructor
@Service
public class UsuarioService {

    private final UsuarioRepository repository;
    private final PasswordEncoder passwordEncoder;

    // Login
    public Usuario validarLogin(LoginRequestDTO dto) {
        Usuario usuario = this.repository.findByEmail(dto.email())
                .orElseThrow(() -> new RuntimeException("Usuário ou senha inválidos"));

        if (passwordEncoder.matches(dto.senha(), usuario.getSenhaHash())) {
            return usuario;
        }

        throw new RuntimeException("Usuário ou senha inválidos");
    }

    // Create
    @Transactional
    public Usuario cadastrarUsuario(RegisterRequestDTO dto){
        Optional<Usuario> usuario = this.repository.findByEmail(dto.email());

        if (usuario.isEmpty()){
            Usuario novoUsuario = new Usuario();
            String[] partes = dto.nomeCompleto().trim().split(" ", 2);
            String nome = partes[0];
            String sobrenome = partes.length > 1 ? partes[1] : "";

            novoUsuario.setSenhaHash(passwordEncoder.encode(dto.senha()));
            novoUsuario.setEmail(dto.email());
            novoUsuario.setCpf(dto.cpf());
            novoUsuario.setTelefone(dto.telefone());
            novoUsuario.setDataNascimento(LocalDate.parse(dto.dataNascimento()));
            novoUsuario.setNome(nome);
            novoUsuario.setSobrenome(sobrenome);
            novoUsuario.setSexo(dto.sexo());

            return repository.save(novoUsuario);
        } else {
            throw new RuntimeException("Usuário já existe");
        }
    }

    // Update
    @Transactional
    public Usuario alterarDadosUsuario(Usuario usuarioLogado, UsuarioUpdateDTO dto){ // <-- Altere a assinatura

        String[] partes = dto.nomeCompleto().trim().split(" ", 2);
        String nome = partes[0];
        String sobrenome = partes.length > 1 ? partes[1] : "";

        usuarioLogado.setSexo(dto.sexo());
        usuarioLogado.setNome(nome);
        usuarioLogado.setTelefone(dto.telefone());
        usuarioLogado.setSobrenome(sobrenome);
        usuarioLogado.setDataNascimento(LocalDate.parse(dto.dataNascimento()));

        Usuario usuarioEmail = repository.findByEmail(dto.email())
                .orElseThrow(() -> new RuntimeException("Já existe um usuário com esse email"));

        usuarioLogado.setEmail(dto.email());
        return repository.save(usuarioLogado);
    }

    //Delete
    @Transactional
    public void excluirUsuario(Usuario usuarioParaExcluir) {
        repository.delete(usuarioParaExcluir);
    }

    // Atualizar Senha
    @Transactional
    public void alterarSenha(Usuario usuarioLogado, AlterarSenhaDTO dto){
        if (dto.senhaAtual() == null || dto.novaSenha() == null) {
            throw new IllegalArgumentException("As senhas não podem ser nulas.");
        }
        
        if (!passwordEncoder.matches(dto.senhaAtual(), usuarioLogado.getSenhaHash())) {
            throw new IllegalArgumentException("A senha atual está incorreta.");
        }

        String novaSenhaHash = passwordEncoder.encode(dto.novaSenha());
        usuarioLogado.setSenhaHash(novaSenhaHash);

        repository.save(usuarioLogado);
    }

    // Atualizar foto
    @Transactional
    public void atualizarFotoPerfil(Usuario usuarioLogado, FotoPerfilRequestDTO dto) {
        usuarioLogado.setFotoPerfil(dto.fotoBase64());
        repository.save(usuarioLogado);
    }
}
