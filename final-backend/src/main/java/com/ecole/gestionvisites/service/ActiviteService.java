package com.ecole.gestionvisites.service;

import com.ecole.gestionvisites.dto.request.ActiviteRequest;
import com.ecole.gestionvisites.dto.response.ActiviteResponse;
import com.ecole.gestionvisites.entity.Activite;
import com.ecole.gestionvisites.entity.Visite;
import com.ecole.gestionvisites.exception.ResourceNotFoundException;
import com.ecole.gestionvisites.repository.ActiviteRepository;
import com.ecole.gestionvisites.repository.VisiteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ActiviteService {

    @Autowired
    private ActiviteRepository activiteRepository;

    @Autowired
    private VisiteRepository visiteRepository;

    public List<ActiviteResponse> getAll() {
        return activiteRepository.findAll()
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    public List<ActiviteResponse> getByVisite(Long visiteId) {
        return activiteRepository.findByVisiteIdOrderByHeureDebutAsc(visiteId)
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    public ActiviteResponse getById(Long id) {
        return toResponse(findOrThrow(id));
    }

    public ActiviteResponse create(ActiviteRequest request) {
        Visite visite = visiteRepository.findById(request.getVisiteId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Visite non trouvée avec l'id: " + request.getVisiteId()));

        Activite activite = Activite.builder()
                .visite(visite)
                .titre(request.getTitre())
                .description(request.getDescription())
                .heureDebut(request.getHeureDebut())
                .heureFin(request.getHeureFin())
                .intervenant(request.getIntervenant())
                .build();

        return toResponse(activiteRepository.save(activite));
    }

    public ActiviteResponse update(Long id, ActiviteRequest request) {
        Activite activite = findOrThrow(id);
        activite.setTitre(request.getTitre());
        activite.setDescription(request.getDescription());
        activite.setHeureDebut(request.getHeureDebut());
        activite.setHeureFin(request.getHeureFin());
        activite.setIntervenant(request.getIntervenant());
        if (request.getStatut() != null)
            activite.setStatut(request.getStatut());
        return toResponse(activiteRepository.save(activite));
    }

    public void delete(Long id) {
        findOrThrow(id);
        activiteRepository.deleteById(id);
    }

    private Activite findOrThrow(Long id) {
        return activiteRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Activité non trouvée avec l'id: " + id));
    }

    private ActiviteResponse toResponse(Activite a) {
        return ActiviteResponse.builder()
                .id(a.getId())
                .visiteId(a.getVisite().getId())
                .titre(a.getTitre())
                .description(a.getDescription())
                .heureDebut(a.getHeureDebut())
                .heureFin(a.getHeureFin())
                .intervenant(a.getIntervenant())
                .statut(a.getStatut())
                .build();
    }
}
