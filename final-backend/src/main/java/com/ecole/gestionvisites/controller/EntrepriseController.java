package com.ecole.gestionvisites.controller;

import com.ecole.gestionvisites.dto.request.EntrepriseRequest;
import com.ecole.gestionvisites.dto.response.EntrepriseResponse;
import com.ecole.gestionvisites.entity.enums.StatutEntreprise;
import com.ecole.gestionvisites.service.EntrepriseService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/entreprises")
@CrossOrigin(origins = "*", maxAge = 3600)
public class EntrepriseController {

    @Autowired
    private EntrepriseService entrepriseService;

    /** GET /api/entreprises */
    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','ENCADRANT')")
    public ResponseEntity<List<EntrepriseResponse>> getAll() {
        return ResponseEntity.ok(entrepriseService.getAllEntreprises());
    }

    /** GET /api/entreprises/{id} */
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','ENCADRANT')")
    public ResponseEntity<EntrepriseResponse> getById(@PathVariable Long id) {
        return ResponseEntity.ok(entrepriseService.getById(id));
    }

    /** GET /api/entreprises/statut/VALIDEE */
    @GetMapping("/statut/{statut}")
    @PreAuthorize("hasAnyRole('ADMIN','ENCADRANT')")
    public ResponseEntity<List<EntrepriseResponse>> getByStatut(
            @PathVariable StatutEntreprise statut) {
        return ResponseEntity.ok(entrepriseService.getByStatut(statut));
    }

    /** POST /api/entreprises */
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<EntrepriseResponse> create(
            @Valid @RequestBody EntrepriseRequest request) {
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(entrepriseService.create(request));
    }

    /** PUT /api/entreprises/{id} */
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<EntrepriseResponse> update(
            @PathVariable Long id,
            @Valid @RequestBody EntrepriseRequest request) {
        return ResponseEntity.ok(entrepriseService.update(id, request));
    }

    /** PATCH /api/entreprises/{id}/statut?valeur=VALIDEE */
    @PatchMapping("/{id}/statut")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<EntrepriseResponse> changerStatut(
            @PathVariable Long id,
            @RequestParam StatutEntreprise valeur) {
        return ResponseEntity.ok(entrepriseService.changerStatut(id, valeur));
    }

    /** DELETE /api/entreprises/{id} */
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        entrepriseService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
