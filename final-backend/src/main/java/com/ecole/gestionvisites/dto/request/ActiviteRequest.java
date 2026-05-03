package com.ecole.gestionvisites.dto.request;

import com.ecole.gestionvisites.entity.Activite.StatutActivite;
import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class ActiviteRequest {

    @NotNull(message = "La visite est obligatoire")
    private Long visiteId;

    @NotBlank(message = "Le titre est obligatoire")
    private String titre;

    private String description;
    private String heureDebut;
    private String heureFin;
    private String intervenant;
    private StatutActivite statut;
}
