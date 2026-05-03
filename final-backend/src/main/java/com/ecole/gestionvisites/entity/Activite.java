package com.ecole.gestionvisites.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "activites")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Activite {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "visite_id", nullable = false)
    private Visite visite;

    @Column(nullable = false)
    private String titre;

    @Column(length = 1000)
    private String description;

    private String heureDebut;
    private String heureFin;
    private String intervenant;

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private StatutActivite statut = StatutActivite.A_VENIR;

    public enum StatutActivite {
        A_VENIR, EN_COURS, TERMINEE
    }
}
