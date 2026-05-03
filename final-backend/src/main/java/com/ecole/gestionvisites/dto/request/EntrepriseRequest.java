package com.ecole.gestionvisites.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class EntrepriseRequest {

    @NotBlank(message = "Le nom est obligatoire")
    private String nom;

    @NotBlank(message = "Le département est obligatoire")
    private String departement;

    private String responsable;

    private String email;

    private String telephone;
    private String adresse;
    private String description;
}
