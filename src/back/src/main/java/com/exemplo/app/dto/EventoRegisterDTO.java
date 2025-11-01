package com.exemplo.app.dto;

import com.exemplo.app.model.Endereco;
import com.exemplo.app.model.enums.GeneroEvento;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

public class EventoRegisterDTO {

    public Endereco endereco;
    public String nomeEvent;
    public String nomeLocalEvent;
    public String bannerEvent;
    public GeneroEvento generoEvento;
    public String descricaoEvent;
    public LocalDate dataInicio;
    public LocalDateTime horarioInicio;
    public LocalDate dataFim;
    public LocalDateTime horarioFim;

    public List<IngressoDTO> ingressos;
}
