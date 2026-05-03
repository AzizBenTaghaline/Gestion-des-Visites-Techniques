package com.ecole.gestionvisites.repository;

import com.ecole.gestionvisites.entity.Notification;
import com.ecole.gestionvisites.entity.enums.Role;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long> {
    List<Notification> findByVisiteId(Long visiteId);

    @Query("SELECT n FROM Notification n JOIN n.destinataires d WHERE d = :role ORDER BY n.date DESC")
    List<Notification> findByDestinataire(@Param("role") Role role);
}
