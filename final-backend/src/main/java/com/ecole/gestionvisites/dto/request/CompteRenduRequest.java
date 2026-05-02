package com.ecole.gestionvisites.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;
import java.util.List;

@Data
public class CompteRenduRequest {

    @NotNull(message = "La visite est obligatoire")
    private Long visiteId;

    @NotBlank(message = "Le contenu est obligatoire")
    private String contenu;

    private String auteur;
    private List<String> documents;
    private List<String> photos;
    private String commentaires;
}
