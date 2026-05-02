package com.ecole.gestionvisites.entity;

import com.ecole.gestionvisites.entity.enums.StatutEntreprise;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;

@Entity
@Table(name = "entreprises")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Entreprise {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Le nom est obligatoire")
    @Column(nullable = false)
    private String nom;

    @NotBlank(message = "Le secteur est obligatoire")
    private String secteur;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @Builder.Default
    private StatutEntreprise statut = StatutEntreprise.EN_ATTENTE;

    private String responsable;

    private String email;

    private String telephone;

    @Column(length = 500)
    private String adresse;

    @Column(length = 1000)
    private String description;
}
