package back.controller;

import back.model.ConsultaUsuario;
import back.service.ConsultaUsuarioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/consultausuario")
@CrossOrigin(origins = "*")
public class ConsultaUsuarioController {

    @Autowired
    private ConsultaUsuarioService consultaUsuarioService;

    // GET /consultausuario → lista todos os usuários
    @GetMapping
    public ResponseEntity<List<ConsultaUsuario>> listarTodos() {
        return ResponseEntity.ok(consultaUsuarioService.listarTodos());
    }

    // GET /consultausuario/{id} → consulta usuário por ID
    @GetMapping("/{id}")
    public ResponseEntity<ConsultaUsuario> buscarPorId(@PathVariable Long id) {
        return consultaUsuarioService.buscarPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
