package com.ecole.gestionvisites.service;

import com.ecole.gestionvisites.dto.request.EvaluationRequest;
import com.ecole.gestionvisites.dto.response.EvaluationResponse;
import com.ecole.gestionvisites.entity.Evaluation;
import com.ecole.gestionvisites.entity.Utilisateur;
import com.ecole.gestionvisites.entity.Visite;
import com.ecole.gestionvisites.exception.ResourceNotFoundException;
import com.ecole.gestionvisites.repository.EvaluationRepository;
import com.ecole.gestionvisites.repository.UtilisateurRepository;
import com.ecole.gestionvisites.repository.VisiteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class EvaluationService {

    @Autowired
    private EvaluationRepository evaluationRepository;

    @Autowired
    private VisiteRepository visiteRepository;

    @Autowired
    private UtilisateurRepository utilisateurRepository;

    public List<EvaluationResponse> getAll() {
        return evaluationRepository.findAll()
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    public List<EvaluationResponse> getByVisite(Long visiteId) {
        return evaluationRepository.findByVisiteId(visiteId)
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    public List<EvaluationResponse> getByEtudiant(Long etudiantId) {
        return evaluationRepository.findByEtudiantId(etudiantId)
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    public EvaluationResponse getById(Long id) {
        return toResponse(findOrThrow(id));
    }

    public Double getAverageNote() {
        return evaluationRepository.findAverageNote();
    }

    public Double getAverageNoteByVisite(Long visiteId) {
        return evaluationRepository.findAverageNoteByVisite(visiteId);
    }

    public EvaluationResponse create(EvaluationRequest request) {
        Visite visite = visiteRepository.findById(request.getVisiteId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Visite non trouvée: " + request.getVisiteId()));

        Utilisateur etudiant = utilisateurRepository.findById(request.getEtudiantId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Utilisateur non trouvé: " + request.getEtudiantId()));

        Evaluation evaluation = Evaluation.builder()
                .visite(visite)
                .etudiant(etudiant)
                .note(request.getNote())
                .commentaire(request.getCommentaire())
                .date(LocalDateTime.now())
                .build();

        return toResponse(evaluationRepository.save(evaluation));
    }

    public EvaluationResponse update(Long id, EvaluationRequest request) {
        Evaluation evaluation = findOrThrow(id);
        evaluation.setNote(request.getNote());
        evaluation.setCommentaire(request.getCommentaire());
        return toResponse(evaluationRepository.save(evaluation));
    }

    public void delete(Long id) {
        findOrThrow(id);
        evaluationRepository.deleteById(id);
    }

    private Evaluation findOrThrow(Long id) {
        return evaluationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Évaluation non trouvée avec l'id: " + id));
    }

    private EvaluationResponse toResponse(Evaluation e) {
        return EvaluationResponse.builder()
                .id(e.getId())
                .visiteId(e.getVisite().getId())
                .etudiantId(e.getEtudiant().getId())
                .etudiantNom(e.getEtudiant().getNom() + " " + e.getEtudiant().getPrenom())
                .note(e.getNote())
                .commentaire(e.getCommentaire())
                .date(e.getDate())
                .build();
    }
}
