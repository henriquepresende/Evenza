package com.exemplo.app.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import com.exemplo.app.model.Endereco;
import com.exemplo.app.model.VisualizacaoDiariaEvento;
import com.exemplo.app.model.enums.GeneroEvento;
import com.exemplo.app.model.enums.StatusEventoADM;

public record EventoSumarioDTO(
        Integer idEvent,
        String nomeEvent,
        String bannerEvent,
        String descricaoEvent,

        LocalDateTime inicioEvento,
        LocalDateTime fimEvento,

        String nomeLocalEvent,

        Endereco endereco,
        GeneroEvento generoEvento,
        StatusEventoADM statusEventoADM,

        List<IngressoSumarioDTO> ingressos,
        List<VisualizacaoDiariaEvento> visualizacoes

) {
    
}
