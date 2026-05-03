package com.ecole.gestionvisites.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "comptes_rendus")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CompteRendu {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "visite_id", nullable = false)
    private Visite visite;

    private String auteur;
    private LocalDateTime dateCreation;

    @Column(columnDefinition = "TEXT")
    private String contenu;

    @ElementCollection
    @CollectionTable(name = "compte_rendu_documents",
                     joinColumns = @JoinColumn(name = "compte_rendu_id"))
    @Column(name = "document")
    @Builder.Default
    private List<String> documents = new ArrayList<>();

    @ElementCollection
    @CollectionTable(name = "compte_rendu_photos",
                     joinColumns = @JoinColumn(name = "compte_rendu_id"))
    @Column(name = "photo")
    @Builder.Default
    private List<String> photos = new ArrayList<>();

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private StatutCompteRendu statut = StatutCompteRendu.BROUILLON;

    private String commentaires;

    public enum StatutCompteRendu {
        BROUILLON, SOUMIS, VALIDE, REJETE
    }
}
