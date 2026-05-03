package com.ecole.gestionvisites.entity;

import com.ecole.gestionvisites.entity.enums.StatutVisite;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import com.ecole.gestionvisites.entity.Utilisateur;

@Entity
@Table(name = "visites")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Visite {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "entreprise_id", nullable = false)
    private Entreprise entreprise;

    @Column(nullable = false)
    private LocalDate date;

    private String horaire;

    @Column(length = 500)
    private String lieu;

    @Column(length = 1000)
    private String description;

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private StatutVisite statut = StatutVisite.PLANIFIEE;

    private int nombreParticipants;
    private String transport;
    private String pointDepart;

        @ManyToOne(fetch = FetchType.LAZY)
        @JoinColumn(name = "encadrant_id")
        private Utilisateur encadrant;

        @ManyToMany(fetch = FetchType.LAZY)
        @JoinTable(name = "visite_etudiants",
            joinColumns = @JoinColumn(name = "visite_id"),
            inverseJoinColumns = @JoinColumn(name = "etudiant_id"))
        @Builder.Default
        private List<Utilisateur> etudiants = new ArrayList<>();

    @ElementCollection
    @CollectionTable(name = "visite_materiel",
                     joinColumns = @JoinColumn(name = "visite_id"))
    @Column(name = "item")
    @Builder.Default
    private List<String> materiel = new ArrayList<>();

    private Double coutEstime;
}
