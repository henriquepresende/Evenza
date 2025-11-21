package com.exemplo.app.controllers;

import com.exemplo.app.dto.compraEingressoDTOS.RealizarCompraDTO;
import com.exemplo.app.model.Usuario;
import com.exemplo.app.services.CompraService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/carrinho")
@RequiredArgsConstructor
public class CompraController {
    private final CompraService compraService;

    @PutMapping("/comprar")
    public ResponseEntity<?> realizarCompra(
            @AuthenticationPrincipal Usuario usuarioLogado,
            @Valid @RequestBody RealizarCompraDTO dto){
        try {
            compraService.realizarCompra(usuarioLogado,dto);
            return ResponseEntity.ok("Compra realizada com sucesso");
        } catch (RuntimeException e){
            return ResponseEntity.badRequest().body(e.getMessage());
        }

    }
}
