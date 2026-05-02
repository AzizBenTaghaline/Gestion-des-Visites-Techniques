package com.ecole.gestionvisites.controller;

import com.ecole.gestionvisites.dto.request.ActiviteRequest;
import com.ecole.gestionvisites.dto.response.ActiviteResponse;
import com.ecole.gestionvisites.service.ActiviteService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/activites")
@CrossOrigin(origins = "*", maxAge = 3600)
public class ActiviteController {

    @Autowired
    private ActiviteService activiteService;

    /** GET /api/activites */
    @GetMapping
    public ResponseEntity<List<ActiviteResponse>> getAll() {
        return ResponseEntity.ok(activiteService.getAll());
    }

    /** GET /api/activites?visiteId=1 */
    @GetMapping(params = "visiteId")
    public ResponseEntity<List<ActiviteResponse>> getByVisite(
            @RequestParam Long visiteId) {
        return ResponseEntity.ok(activiteService.getByVisite(visiteId));
    }

    /** GET /api/activites/{id} */
    @GetMapping("/{id}")
    public ResponseEntity<ActiviteResponse> getById(@PathVariable Long id) {
        return ResponseEntity.ok(activiteService.getById(id));
    }

    /** POST /api/activites */
    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','ENCADRANT')")
    public ResponseEntity<ActiviteResponse> create(
            @Valid @RequestBody ActiviteRequest request) {
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(activiteService.create(request));
    }

    /** PUT /api/activites/{id} */
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','ENCADRANT')")
    public ResponseEntity<ActiviteResponse> update(
            @PathVariable Long id,
            @Valid @RequestBody ActiviteRequest request) {
        return ResponseEntity.ok(activiteService.update(id, request));
    }

    /** DELETE /api/activites/{id} */
    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','ENCADRANT')")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        activiteService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
