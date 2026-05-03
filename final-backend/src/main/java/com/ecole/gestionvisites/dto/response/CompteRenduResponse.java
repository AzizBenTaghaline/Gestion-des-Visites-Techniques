package com.ecole.gestionvisites.dto.response;

import com.ecole.gestionvisites.entity.CompteRendu.StatutCompteRendu;
import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
public class CompteRenduResponse {
    private Long id;
    private Long visiteId;
    private String auteur;
    private LocalDateTime dateCreation;
    private String contenu;
    private List<String> documents;
    private List<String> photos;
    private StatutCompteRendu statut;
    private String commentaires;
}
