package com.exemplo.app.dto;

import java.time.LocalDate;

import com.exemplo.app.model.enums.StatusEventoADM;

public record MeusEventosCardDTO( 
    Integer idEvent,
    String nomeEvent,
    LocalDate dataInicio,
    String nomeLocalEvent,
    String bannerEvent,
    String cidade,
    String uf,
    StatusEventoADM statusADM

) {

}  

