package com.ecole.gestionvisites.repository;

import com.ecole.gestionvisites.entity.Evaluation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface EvaluationRepository extends JpaRepository<Evaluation, Long> {
    List<Evaluation> findByVisiteId(Long visiteId);
    List<Evaluation> findByEtudiantId(Long etudiantId);

    @Query("SELECT AVG(e.note) FROM Evaluation e")
    Double findAverageNote();

    @Query("SELECT AVG(e.note) FROM Evaluation e WHERE e.visite.id = :visiteId")
    Double findAverageNoteByVisite(@Param("visiteId") Long visiteId);
}
