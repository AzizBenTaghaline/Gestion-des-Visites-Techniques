package com.ecole.gestionvisites.repository;

import com.ecole.gestionvisites.entity.CompteRendu;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface CompteRenduRepository extends JpaRepository<CompteRendu, Long> {
    List<CompteRendu> findByVisiteId(Long visiteId);
    Optional<CompteRendu> findByVisiteIdAndAuteur(Long visiteId, String auteur);
}
