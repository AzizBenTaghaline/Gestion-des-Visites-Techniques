package com.ecole.gestionvisites.controller;

import com.ecole.gestionvisites.dto.request.EvaluationRequest;
import com.ecole.gestionvisites.dto.response.EvaluationResponse;
import com.ecole.gestionvisites.service.EvaluationService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/evaluations")
@CrossOrigin(origins = "*", maxAge = 3600)
public class EvaluationController {

    @Autowired
    private EvaluationService evaluationService;

    /** GET /api/evaluations */
    @GetMapping
    public ResponseEntity<List<EvaluationResponse>> getAll() {
        return ResponseEntity.ok(evaluationService.getAll());
    }

    /** GET /api/evaluations?visiteId=1 */
    @GetMapping(params = "visiteId")
    public ResponseEntity<List<EvaluationResponse>> getByVisite(
            @RequestParam Long visiteId) {
        return ResponseEntity.ok(evaluationService.getByVisite(visiteId));
    }

    /** GET /api/evaluations?etudiantId=2 */
    @GetMapping(params = "etudiantId")
    public ResponseEntity<List<EvaluationResponse>> getByEtudiant(
            @RequestParam Long etudiantId) {
        return ResponseEntity.ok(evaluationService.getByEtudiant(etudiantId));
    }

    /** GET /api/evaluations/{id} */
    @GetMapping("/{id}")
    public ResponseEntity<EvaluationResponse> getById(@PathVariable Long id) {
        return ResponseEntity.ok(evaluationService.getById(id));
    }

    /** GET /api/evaluations/moyenne */
    @GetMapping("/moyenne")
    public ResponseEntity<Double> getMoyenne() {
        return ResponseEntity.ok(evaluationService.getAverageNote());
    }

    /** GET /api/evaluations/moyenne?visiteId=1 */
    @GetMapping(value = "/moyenne", params = "visiteId")
    public ResponseEntity<Double> getMoyenneByVisite(@RequestParam Long visiteId) {
        return ResponseEntity.ok(evaluationService.getAverageNoteByVisite(visiteId));
    }

    /** POST /api/evaluations */
    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','ETUDIANT')")
    public ResponseEntity<EvaluationResponse> create(
            @Valid @RequestBody EvaluationRequest request) {
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(evaluationService.create(request));
    }

    /** PUT /api/evaluations/{id} */
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','ETUDIANT')")
    public ResponseEntity<EvaluationResponse> update(
            @PathVariable Long id,
            @Valid @RequestBody EvaluationRequest request) {
        return ResponseEntity.ok(evaluationService.update(id, request));
    }

    /** DELETE /api/evaluations/{id} */
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        evaluationService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
