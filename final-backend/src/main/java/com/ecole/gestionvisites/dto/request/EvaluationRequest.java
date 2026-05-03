package com.ecole.gestionvisites.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class EvaluationRequest {

    @NotNull(message = "La visite est obligatoire")
    private Long visiteId;

    @NotNull(message = "L'etudiant est obligatoire")
    private Long etudiantId;

    @Min(1) @Max(5)
    private int note;

    private String commentaire;
}
