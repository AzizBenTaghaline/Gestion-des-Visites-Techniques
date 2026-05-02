package com.ecole.gestionvisites.entity;

import com.ecole.gestionvisites.entity.enums.Role;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "notifications")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Notification {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String titre;

    @Column(length = 1000)
    private String message;

    private LocalDateTime date;

    @Enumerated(EnumType.STRING)
    private TypeNotification type;

    @ElementCollection
    @Enumerated(EnumType.STRING)
    @CollectionTable(name = "notification_destinataires",
                     joinColumns = @JoinColumn(name = "notification_id"))
    @Column(name = "role")
    @Builder.Default
    private List<Role> destinataires = new ArrayList<>();

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "visite_id")
    private Visite visite;

    public enum TypeNotification {
        RAPPEL, ANNONCE, ALERTE, CHANGEMENT
    }
}
