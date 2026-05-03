package com.ecole.gestionvisites.controller;

import com.ecole.gestionvisites.dto.request.NotificationRequest;
import com.ecole.gestionvisites.dto.response.NotificationResponse;
import com.ecole.gestionvisites.entity.enums.Role;
import com.ecole.gestionvisites.service.NotificationService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
@CrossOrigin(origins = "*", maxAge = 3600)
public class NotificationController {

    @Autowired
    private NotificationService notificationService;

    /** GET /api/notifications */
    @GetMapping
    public ResponseEntity<List<NotificationResponse>> getAll() {
        return ResponseEntity.ok(notificationService.getAll());
    }

    /** GET /api/notifications?role=ETUDIANT */
    @GetMapping(params = "role")
    public ResponseEntity<List<NotificationResponse>> getByRole(
            @RequestParam Role role) {
        return ResponseEntity.ok(notificationService.getByRole(role));
    }

    /** GET /api/notifications/{id} */
    @GetMapping("/{id}")
    public ResponseEntity<NotificationResponse> getById(@PathVariable Long id) {
        return ResponseEntity.ok(notificationService.getById(id));
    }

    /** POST /api/notifications */
    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','ENCADRANT')")
    public ResponseEntity<NotificationResponse> create(
            @Valid @RequestBody NotificationRequest request) {
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(notificationService.create(request));
    }

    /** DELETE /api/notifications/{id} */
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        notificationService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
