package com.ecole.gestionvisites.controller;

import com.ecole.gestionvisites.dto.request.VisiteRequest;
import com.ecole.gestionvisites.dto.response.VisiteResponse;
import com.ecole.gestionvisites.entity.enums.StatutVisite;
import com.ecole.gestionvisites.service.VisiteService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/visites")
@CrossOrigin(origins = "*", maxAge = 3600)
public class VisiteController {

    @Autowired
    private VisiteService visiteService;

    /** GET /api/visites */
    @GetMapping
    public ResponseEntity<List<VisiteResponse>> getAll() {
        return ResponseEntity.ok(visiteService.getAll());
    }

    /** GET /api/visites/upcoming */
    @GetMapping("/upcoming")
    public ResponseEntity<List<VisiteResponse>> getUpcoming() {
        return ResponseEntity.ok(visiteService.getUpcoming());
    }

    /** GET /api/visites/{id} */
    @GetMapping("/{id}")
    public ResponseEntity<VisiteResponse> getById(@PathVariable Long id) {
        return ResponseEntity.ok(visiteService.getById(id));
    }

    /** GET /api/visites/statut/PLANIFIEE */
    @GetMapping("/statut/{statut}")
    public ResponseEntity<List<VisiteResponse>> getByStatut(
            @PathVariable StatutVisite statut) {
        return ResponseEntity.ok(visiteService.getByStatut(statut));
    }

    /** POST /api/visites */
    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','ENCADRANT')")
    public ResponseEntity<VisiteResponse> create(
            @Valid @RequestBody VisiteRequest request) {
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(visiteService.create(request));
    }

    /** PUT /api/visites/{id} */
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','ENCADRANT')")
    public ResponseEntity<VisiteResponse> update(
            @PathVariable Long id,
            @Valid @RequestBody VisiteRequest request) {
        return ResponseEntity.ok(visiteService.update(id, request));
    }

    /** PATCH /api/visites/{id}/statut?valeur=EN_COURS */
    @PatchMapping("/{id}/statut")
    @PreAuthorize("hasAnyRole('ADMIN','ENCADRANT')")
    public ResponseEntity<VisiteResponse> changerStatut(
            @PathVariable Long id,
            @RequestParam StatutVisite valeur) {
        return ResponseEntity.ok(visiteService.changerStatut(id, valeur));
    }

    /** DELETE /api/visites/{id} */
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        visiteService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
