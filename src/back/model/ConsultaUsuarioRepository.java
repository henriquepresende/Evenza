package back.model;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;




@Repository
public interface ConsultaUsuarioRepository extends JpaRepository<ConsultaUsuario, Long> {
}
