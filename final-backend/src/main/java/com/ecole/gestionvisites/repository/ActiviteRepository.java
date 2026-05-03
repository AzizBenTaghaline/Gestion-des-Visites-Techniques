package com.ecole.gestionvisites.repository;

import com.ecole.gestionvisites.entity.Activite;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ActiviteRepository extends JpaRepository<Activite, Long> {
    List<Activite> findByVisiteId(Long visiteId);
    List<Activite> findByVisiteIdOrderByHeureDebutAsc(Long visiteId);
}
