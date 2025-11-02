package com.exemplo.app.controllers;

import com.exemplo.app.model.enums.GeneroEvento;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/utils")
public class UtilController {

    @GetMapping("/generos")
    public ResponseEntity<GeneroEvento[]> getGeneros() {
        return ResponseEntity.ok(GeneroEvento.values());
    }

}
