package com.ecole.gestionvisites.dto.response;

import com.ecole.gestionvisites.entity.Activite.StatutActivite;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ActiviteResponse {
    private Long id;
    private Long visiteId;
    private String titre;
    private String description;
    private String heureDebut;
    private String heureFin;
    private String intervenant;
    private StatutActivite statut;
}
