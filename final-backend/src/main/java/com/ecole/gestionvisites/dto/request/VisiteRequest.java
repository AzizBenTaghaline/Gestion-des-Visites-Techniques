package com.ecole.gestionvisites.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;
import java.time.LocalDate;
import java.util.List;

@Data
public class VisiteRequest {

    @NotNull(message = "L'entreprise est obligatoire")
    private Long entrepriseId;

    @NotNull(message = "La date est obligatoire")
    private LocalDate date;

    private String horaire;
    private String lieu;
    private String description;
    private int nombreParticipants;
    private String transport;
    private String pointDepart;
    private Long encadrantId;
    private List<Long> etudiantIds;
    private List<String> materiel;
    private Double coutEstime;
}
