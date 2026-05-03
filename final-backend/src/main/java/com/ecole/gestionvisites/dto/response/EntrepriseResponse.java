package com.ecole.gestionvisites.dto.response;

import com.ecole.gestionvisites.entity.enums.StatutEntreprise;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class EntrepriseResponse {
    private Long id;
    private String nom;
    private String departement;
    private StatutEntreprise statut;
    private String responsable;
    private String email;
    private String telephone;
    private String adresse;
    private String description;
}
