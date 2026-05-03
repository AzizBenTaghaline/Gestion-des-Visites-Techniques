package com.ecole.gestionvisites.service;

import com.ecole.gestionvisites.dto.request.EntrepriseRequest;
import com.ecole.gestionvisites.dto.response.EntrepriseResponse;
import com.ecole.gestionvisites.entity.Entreprise;
import com.ecole.gestionvisites.entity.enums.StatutEntreprise;
import com.ecole.gestionvisites.exception.ResourceNotFoundException;
import com.ecole.gestionvisites.entity.enums.Departement;
import com.ecole.gestionvisites.repository.EntrepriseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class EntrepriseService {

    private static final String ENTITY_TYPE = "ENTREPRISE";

    @Autowired
    private EntrepriseRepository entrepriseRepository;

    @Autowired
    private MongoSyncService mongoSyncService;

    public List<EntrepriseResponse> getAllEntreprises() {
        return entrepriseRepository.findAll()
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    public EntrepriseResponse getById(Long id) {
        return toResponse(findOrThrow(id));
    }

    public List<EntrepriseResponse> getByStatut(StatutEntreprise statut) {
        return entrepriseRepository.findByStatut(statut)
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    public EntrepriseResponse create(EntrepriseRequest request) {
        Entreprise e = Entreprise.builder()
                .nom(request.getNom())
                .departement(Departement.fromValue(request.getDepartement()))
                .responsable(request.getResponsable())
                .email(request.getEmail())
                .telephone(request.getTelephone())
                .adresse(request.getAdresse())
                .description(request.getDescription())
                .statut(StatutEntreprise.EN_ATTENTE)
                .build();
        EntrepriseResponse response = toResponse(entrepriseRepository.save(e));
        mongoSyncService.upsert(ENTITY_TYPE, response.getId(), response);
        return response;
    }

    public EntrepriseResponse update(Long id, EntrepriseRequest request) {
        Entreprise e = findOrThrow(id);
        e.setNom(request.getNom());
        e.setDepartement(Departement.fromValue(request.getDepartement()));
        e.setResponsable(request.getResponsable());
        e.setEmail(request.getEmail());
        e.setTelephone(request.getTelephone());
        e.setAdresse(request.getAdresse());
        e.setDescription(request.getDescription());
        EntrepriseResponse response = toResponse(entrepriseRepository.save(e));
        mongoSyncService.upsert(ENTITY_TYPE, response.getId(), response);
        return response;
    }

    public EntrepriseResponse changerStatut(Long id, StatutEntreprise statut) {
        Entreprise e = findOrThrow(id);
        e.setStatut(statut);
        EntrepriseResponse response = toResponse(entrepriseRepository.save(e));
        mongoSyncService.upsert(ENTITY_TYPE, response.getId(), response);
        return response;
    }

    public void delete(Long id) {
        findOrThrow(id);
        entrepriseRepository.deleteById(id);
        mongoSyncService.remove(ENTITY_TYPE, id);
    }

    private Entreprise findOrThrow(Long id) {
        return entrepriseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Entreprise non trouvée avec l'id: " + id));
    }

    private EntrepriseResponse toResponse(Entreprise e) {
        return EntrepriseResponse.builder()
                .id(e.getId())
                .nom(e.getNom())
                .departement(e.getDepartement() != null ? e.getDepartement().getValue() : null)
                .statut(e.getStatut())
                .responsable(e.getResponsable())
                .email(e.getEmail())
                .telephone(e.getTelephone())
                .adresse(e.getAdresse())
                .description(e.getDescription())
                .build();
    }
}
