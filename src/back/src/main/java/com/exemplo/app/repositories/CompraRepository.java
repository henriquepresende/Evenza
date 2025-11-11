package com.exemplo.app.repositories;

import com.exemplo.app.model.Compra;
import com.exemplo.app.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CompraRepository extends JpaRepository<Compra, Integer> {
    List<Compra> findAllByUsuario(Usuario usuario);
}
