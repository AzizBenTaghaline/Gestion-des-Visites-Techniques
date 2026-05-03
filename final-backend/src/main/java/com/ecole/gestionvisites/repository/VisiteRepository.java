package com.ecole.gestionvisites.repository;

import com.ecole.gestionvisites.entity.Utilisateur;
import com.ecole.gestionvisites.entity.Visite;
import com.ecole.gestionvisites.entity.enums.StatutVisite;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface VisiteRepository extends JpaRepository<Visite, Long> {
    List<Visite> findByStatut(StatutVisite statut);

    List<Visite> findByEntrepriseId(Long entrepriseId);

    List<Visite> findByDateAfterOrderByDateAsc(LocalDate date);

    @Query("SELECT v FROM Visite v WHERE v.statut = 'PLANIFIEE' AND v.date > CURRENT_DATE ORDER BY v.date ASC")
    List<Visite> findUpcomingVisites();

    long countByStatut(StatutVisite statut);

    // Access control methods
    List<Visite> findByEncadrant(Utilisateur encadrant);

    @Query("SELECT DISTINCT v FROM Visite v WHERE :utilisateur MEMBER OF v.etudiants")
    List<Visite> findByEtudiantsContaining(Utilisateur utilisateur);
}
