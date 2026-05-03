package com.ecole.gestionvisites.repository;

import com.ecole.gestionvisites.entity.Entreprise;
import com.ecole.gestionvisites.entity.enums.StatutEntreprise;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import com.ecole.gestionvisites.entity.enums.Departement;

@Repository
public interface EntrepriseRepository extends JpaRepository<Entreprise, Long> {
    List<Entreprise> findByStatut(StatutEntreprise statut);

    List<Entreprise> findByDepartement(Departement departement);

    List<Entreprise> findByNomContainingIgnoreCase(String nom);

    long countByStatut(StatutEntreprise statut);
}
