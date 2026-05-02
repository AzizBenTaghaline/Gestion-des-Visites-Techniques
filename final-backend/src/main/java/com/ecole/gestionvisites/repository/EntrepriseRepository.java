package com.ecole.gestionvisites.repository;

import com.ecole.gestionvisites.entity.Entreprise;
import com.ecole.gestionvisites.entity.enums.StatutEntreprise;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface EntrepriseRepository extends JpaRepository<Entreprise, Long> {
    List<Entreprise> findByStatut(StatutEntreprise statut);
    List<Entreprise> findBySecteur(String secteur);
    List<Entreprise> findByNomContainingIgnoreCase(String nom);
    long countByStatut(StatutEntreprise statut);
}
