package com.exemplo.app.repositories;

import com.exemplo.app.dto.eventoDTOs.VendaCronologicaDTO;
import com.exemplo.app.model.Ingressos;
import com.exemplo.app.model.enums.StatusIngresso;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;

public interface IngressoRepository extends JpaRepository<Ingressos, Integer> {
    List<Ingressos> findAllByStatusIngressoAndInicioIngressoBefore(StatusIngresso statusIngresso, LocalDateTime time);
    List<Ingressos> findAllByStatusIngressoAndFimIngressoBefore(StatusIngresso statusIngresso, LocalDateTime time);
    List<Ingressos> findAllByStatusIngressoAndQuantDisponivel(StatusIngresso statusIngresso, int quant);

    @Query("""
    SELECT NEW com.exemplo.app.dto.eventoDTOs.VendaCronologicaDTO(
        CAST(c.dataCompra AS java.time.LocalDate),
        SUM(ic.quantItem)
    )
    FROM ItemCompra ic
    JOIN ic.compra c
    JOIN ic.ingresso i
    WHERE i.evento.idEvent = :idEvento
    GROUP BY CAST(c.dataCompra AS java.time.LocalDate)
    ORDER BY CAST(c.dataCompra AS java.time.LocalDate)
""")
    List<VendaCronologicaDTO> findVendasCronologicasPorEvento(@Param("idEvento")Integer idEvento);
}
