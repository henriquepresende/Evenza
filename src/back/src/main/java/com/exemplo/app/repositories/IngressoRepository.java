package com.exemplo.app.repositories;

import com.exemplo.app.model.Ingressos;
import org.springframework.data.jpa.repository.JpaRepository;

public interface IngressoRepository extends JpaRepository<Ingressos, Integer> {
}
