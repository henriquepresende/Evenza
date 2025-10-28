package com.exemplo.app.services;

import com.exemplo.app.repositories.UsuarioRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
public class EventoService {
    private final UsuarioRepository usuarioRepository;


}
