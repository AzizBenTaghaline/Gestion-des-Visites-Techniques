package com.ecole.gestionvisites.dto.response;

import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Builder
public class EvaluationResponse {
    private Long id;
    private Long visiteId;
    private Long etudiantId;
    private String etudiantNom;
    private int note;
    private String commentaire;
    private LocalDateTime date;
}
