package com.ecole.gestionvisites.service;

import com.ecole.gestionvisites.dto.request.NotificationRequest;
import com.ecole.gestionvisites.dto.response.NotificationResponse;
import com.ecole.gestionvisites.entity.Notification;
import com.ecole.gestionvisites.entity.Visite;
import com.ecole.gestionvisites.entity.enums.Role;
import com.ecole.gestionvisites.exception.ResourceNotFoundException;
import com.ecole.gestionvisites.repository.NotificationRepository;
import com.ecole.gestionvisites.repository.VisiteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class NotificationService {

    private static final String ENTITY_TYPE = "NOTIFICATION";

    @Autowired
    private NotificationRepository notificationRepository;

    @Autowired
    private VisiteRepository visiteRepository;

    @Autowired
    private MongoSyncService mongoSyncService;

    public List<NotificationResponse> getAll() {
        return notificationRepository.findAll()
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    public List<NotificationResponse> getByRole(Role role) {
        return notificationRepository.findByDestinataire(role)
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    public NotificationResponse getById(Long id) {
        return toResponse(findOrThrow(id));
    }

    public NotificationResponse create(NotificationRequest request) {
        Visite visite = null;
        if (request.getVisiteId() != null) {
            visite = visiteRepository.findById(request.getVisiteId())
                    .orElseThrow(() -> new ResourceNotFoundException(
                            "Visite non trouvée: " + request.getVisiteId()));
        }

        Notification notification = Notification.builder()
                .titre(request.getTitre())
                .message(request.getMessage())
                .type(request.getType())
                .destinataires(request.getDestinataires() != null
                        ? request.getDestinataires()
                        : new ArrayList<>())
                .visite(visite)
                .date(LocalDateTime.now())
                .build();

        NotificationResponse response = toResponse(notificationRepository.save(notification));
        mongoSyncService.upsert(ENTITY_TYPE, response.getId(), response);
        return response;
    }

    public void delete(Long id) {
        findOrThrow(id);
        notificationRepository.deleteById(id);
        mongoSyncService.remove(ENTITY_TYPE, id);
    }

    private Notification findOrThrow(Long id) {
        return notificationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Notification non trouvée avec l'id: " + id));
    }

    private NotificationResponse toResponse(Notification n) {
        return NotificationResponse.builder()
                .id(n.getId())
                .titre(n.getTitre())
                .message(n.getMessage())
                .date(n.getDate())
                .type(n.getType())
                .destinataires(n.getDestinataires())
                .visiteId(n.getVisite() != null ? n.getVisite().getId() : null)
                .build();
    }
}
