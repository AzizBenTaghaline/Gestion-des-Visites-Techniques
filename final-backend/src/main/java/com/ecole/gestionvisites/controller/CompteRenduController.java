package com.ecole.gestionvisites.controller;

import com.ecole.gestionvisites.dto.request.CompteRenduRequest;
import com.ecole.gestionvisites.dto.response.CompteRenduResponse;
import com.ecole.gestionvisites.entity.CompteRendu.StatutCompteRendu;
import com.ecole.gestionvisites.service.CompteRenduService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/comptes-rendus")
@CrossOrigin(origins = "*", maxAge = 3600)
public class CompteRenduController {

    @Autowired
    private CompteRenduService compteRenduService;

    /** GET /api/comptes-rendus */
    @GetMapping
    public ResponseEntity<List<CompteRenduResponse>> getAll() {
        return ResponseEntity.ok(compteRenduService.getAll());
    }

    /** GET /api/comptes-rendus?visiteId=1 */
    @GetMapping(params = "visiteId")
    public ResponseEntity<List<CompteRenduResponse>> getByVisite(
            @RequestParam Long visiteId) {
        return ResponseEntity.ok(compteRenduService.getByVisite(visiteId));
    }

    /** GET /api/comptes-rendus/{id} */
    @GetMapping("/{id}")
    public ResponseEntity<CompteRenduResponse> getById(@PathVariable Long id) {
        return ResponseEntity.ok(compteRenduService.getById(id));
    }

    /** POST /api/comptes-rendus */
    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','ENCADRANT','ETUDIANT')")
    public ResponseEntity<CompteRenduResponse> create(
            @Valid @RequestBody CompteRenduRequest request) {
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(compteRenduService.create(request));
    }

    /** PUT /api/comptes-rendus/{id} */
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','ENCADRANT','ETUDIANT')")
    public ResponseEntity<CompteRenduResponse> update(
            @PathVariable Long id,
            @Valid @RequestBody CompteRenduRequest request) {
        return ResponseEntity.ok(compteRenduService.update(id, request));
    }

    /** PATCH /api/comptes-rendus/{id}/statut?valeur=VALIDE */
    @PatchMapping("/{id}/statut")
    @PreAuthorize("hasAnyRole('ADMIN','ENCADRANT')")
    public ResponseEntity<CompteRenduResponse> changerStatut(
            @PathVariable Long id,
            @RequestParam StatutCompteRendu valeur) {
        return ResponseEntity.ok(compteRenduService.changerStatut(id, valeur));
    }

    /** DELETE /api/comptes-rendus/{id} */
    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','ENCADRANT')")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        compteRenduService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
