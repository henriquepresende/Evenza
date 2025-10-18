package back.service;

import back.model.ConsultaUsuario;
import back.model.ConsultaUsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class ConsultaUsuarioService {

    @Autowired
    private ConsultaUsuarioRepository consultaUsuarioRepository;

    // Lista todos os usuários
    public List<ConsultaUsuario> listarTodos() {
        return consultaUsuarioRepository.findAll();
    }

    // Busca um usuário pelo ID
    public Optional<ConsultaUsuario> buscarPorId(Long id) {
        return consultaUsuarioRepository.findById(id);
    }
}
