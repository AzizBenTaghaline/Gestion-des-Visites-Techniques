package com.ecole.gestionvisites.service;

import com.ecole.gestionvisites.dto.request.EntrepriseRequest;
import com.ecole.gestionvisites.dto.response.EntrepriseResponse;
import com.ecole.gestionvisites.entity.Entreprise;
import com.ecole.gestionvisites.entity.enums.StatutEntreprise;
import com.ecole.gestionvisites.exception.ResourceNotFoundException;
import com.ecole.gestionvisites.repository.EntrepriseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class EntrepriseService {

    @Autowired
    private EntrepriseRepository entrepriseRepository;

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
                .secteur(request.getSecteur())
                .responsable(request.getResponsable())
                .email(request.getEmail())
                .telephone(request.getTelephone())
                .adresse(request.getAdresse())
                .description(request.getDescription())
                .statut(StatutEntreprise.EN_ATTENTE)
                .build();
        return toResponse(entrepriseRepository.save(e));
    }

    public EntrepriseResponse update(Long id, EntrepriseRequest request) {
        Entreprise e = findOrThrow(id);
        e.setNom(request.getNom());
        e.setSecteur(request.getSecteur());
        e.setResponsable(request.getResponsable());
        e.setEmail(request.getEmail());
        e.setTelephone(request.getTelephone());
        e.setAdresse(request.getAdresse());
        e.setDescription(request.getDescription());
        return toResponse(entrepriseRepository.save(e));
    }

    public EntrepriseResponse changerStatut(Long id, StatutEntreprise statut) {
        Entreprise e = findOrThrow(id);
        e.setStatut(statut);
        return toResponse(entrepriseRepository.save(e));
    }

    public void delete(Long id) {
        findOrThrow(id);
        entrepriseRepository.deleteById(id);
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
                .secteur(e.getSecteur())
                .statut(e.getStatut())
                .responsable(e.getResponsable())
                .email(e.getEmail())
                .telephone(e.getTelephone())
                .adresse(e.getAdresse())
                .description(e.getDescription())
                .build();
    }
}
