package com.ecole.gestionvisites.dto.response;

import com.ecole.gestionvisites.entity.enums.StatutVisite;
import lombok.Builder;
import lombok.Data;
import java.time.LocalDate;
import java.util.List;

@Data
@Builder
public class VisiteResponse {
    private Long id;
    private Long entrepriseId;
    private String entrepriseNom;
    private LocalDate date;
    private String horaire;
    private String lieu;
    private String description;
    private StatutVisite statut;
    private int nombreParticipants;
    private String transport;
    private String pointDepart;
    private List<String> encadrants;
    private List<String> materiel;
    private Double coutEstime;
}
