package com.ecole.gestionvisites.service;

import com.ecole.gestionvisites.dto.request.CompteRenduRequest;
import com.ecole.gestionvisites.dto.response.CompteRenduResponse;
import com.ecole.gestionvisites.entity.CompteRendu;
import com.ecole.gestionvisites.entity.CompteRendu.StatutCompteRendu;
import com.ecole.gestionvisites.entity.Visite;
import com.ecole.gestionvisites.exception.ResourceNotFoundException;
import com.ecole.gestionvisites.repository.CompteRenduRepository;
import com.ecole.gestionvisites.repository.VisiteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class CompteRenduService {

    @Autowired
    private CompteRenduRepository compteRenduRepository;

    @Autowired
    private VisiteRepository visiteRepository;

    public List<CompteRenduResponse> getAll() {
        return compteRenduRepository.findAll()
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    public List<CompteRenduResponse> getByVisite(Long visiteId) {
        return compteRenduRepository.findByVisiteId(visiteId)
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    public CompteRenduResponse getById(Long id) {
        return toResponse(findOrThrow(id));
    }

    public CompteRenduResponse create(CompteRenduRequest request) {
        Visite visite = visiteRepository.findById(request.getVisiteId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Visite non trouvée avec l'id: " + request.getVisiteId()));

        CompteRendu cr = CompteRendu.builder()
                .visite(visite)
                .auteur(request.getAuteur())
                .contenu(request.getContenu())
                .documents(request.getDocuments() != null ? request.getDocuments() : new ArrayList<>())
                .photos(request.getPhotos() != null ? request.getPhotos() : new ArrayList<>())
                .commentaires(request.getCommentaires())
                .dateCreation(LocalDateTime.now())
                .statut(StatutCompteRendu.BROUILLON)
                .build();

        return toResponse(compteRenduRepository.save(cr));
    }

    public CompteRenduResponse update(Long id, CompteRenduRequest request) {
        CompteRendu cr = findOrThrow(id);
        cr.setContenu(request.getContenu());
        cr.setCommentaires(request.getCommentaires());
        if (request.getDocuments() != null) cr.setDocuments(request.getDocuments());
        if (request.getPhotos() != null) cr.setPhotos(request.getPhotos());
        return toResponse(compteRenduRepository.save(cr));
    }

    public CompteRenduResponse changerStatut(Long id, StatutCompteRendu statut) {
        CompteRendu cr = findOrThrow(id);
        cr.setStatut(statut);
        return toResponse(compteRenduRepository.save(cr));
    }

    public void delete(Long id) {
        findOrThrow(id);
        compteRenduRepository.deleteById(id);
    }

    private CompteRendu findOrThrow(Long id) {
        return compteRenduRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Compte rendu non trouvé avec l'id: " + id));
    }

    private CompteRenduResponse toResponse(CompteRendu cr) {
        return CompteRenduResponse.builder()
                .id(cr.getId())
                .visiteId(cr.getVisite().getId())
                .auteur(cr.getAuteur())
                .dateCreation(cr.getDateCreation())
                .contenu(cr.getContenu())
                .documents(cr.getDocuments())
                .photos(cr.getPhotos())
                .statut(cr.getStatut())
                .commentaires(cr.getCommentaires())
                .build();
    }
}
