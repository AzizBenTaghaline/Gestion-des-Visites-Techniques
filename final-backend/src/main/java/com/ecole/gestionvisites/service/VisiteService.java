package com.ecole.gestionvisites.service;

import com.ecole.gestionvisites.dto.request.VisiteRequest;
import com.ecole.gestionvisites.dto.response.VisiteResponse;
import com.ecole.gestionvisites.entity.Entreprise;
import com.ecole.gestionvisites.entity.Visite;
import com.ecole.gestionvisites.entity.enums.StatutVisite;
import com.ecole.gestionvisites.exception.ResourceNotFoundException;
import com.ecole.gestionvisites.repository.EntrepriseRepository;
import com.ecole.gestionvisites.repository.VisiteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class VisiteService {

    @Autowired
    private VisiteRepository visiteRepository;

    @Autowired
    private EntrepriseRepository entrepriseRepository;

    public List<VisiteResponse> getAll() {
        return visiteRepository.findAll()
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    public VisiteResponse getById(Long id) {
        return toResponse(findOrThrow(id));
    }

    public List<VisiteResponse> getByStatut(StatutVisite statut) {
        return visiteRepository.findByStatut(statut)
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    public List<VisiteResponse> getUpcoming() {
        return visiteRepository.findUpcomingVisites()
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    public VisiteResponse create(VisiteRequest request) {
        Entreprise entreprise = entrepriseRepository.findById(request.getEntrepriseId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Entreprise non trouvée avec l'id: " + request.getEntrepriseId()));

        Visite visite = Visite.builder()
                .entreprise(entreprise)
                .date(request.getDate())
                .horaire(request.getHoraire())
                .lieu(request.getLieu())
                .description(request.getDescription())
                .nombreParticipants(request.getNombreParticipants())
                .transport(request.getTransport())
                .pointDepart(request.getPointDepart())
                .encadrants(request.getEncadrants() != null ? request.getEncadrants() : new ArrayList<>())
                .materiel(request.getMateriel() != null ? request.getMateriel() : new ArrayList<>())
                .coutEstime(request.getCoutEstime())
                .statut(StatutVisite.PLANIFIEE)
                .build();

        return toResponse(visiteRepository.save(visite));
    }

    public VisiteResponse update(Long id, VisiteRequest request) {
        Visite visite = findOrThrow(id);

        Entreprise entreprise = entrepriseRepository.findById(request.getEntrepriseId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Entreprise non trouvée avec l'id: " + request.getEntrepriseId()));

        visite.setEntreprise(entreprise);
        visite.setDate(request.getDate());
        visite.setHoraire(request.getHoraire());
        visite.setLieu(request.getLieu());
        visite.setDescription(request.getDescription());
        visite.setNombreParticipants(request.getNombreParticipants());
        visite.setTransport(request.getTransport());
        visite.setPointDepart(request.getPointDepart());
        if (request.getEncadrants() != null) visite.setEncadrants(request.getEncadrants());
        if (request.getMateriel() != null) visite.setMateriel(request.getMateriel());
        visite.setCoutEstime(request.getCoutEstime());

        return toResponse(visiteRepository.save(visite));
    }

    public VisiteResponse changerStatut(Long id, StatutVisite statut) {
        Visite visite = findOrThrow(id);
        visite.setStatut(statut);
        return toResponse(visiteRepository.save(visite));
    }

    public void delete(Long id) {
        findOrThrow(id);
        visiteRepository.deleteById(id);
    }

    private Visite findOrThrow(Long id) {
        return visiteRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Visite non trouvée avec l'id: " + id));
    }

    private VisiteResponse toResponse(Visite v) {
        return VisiteResponse.builder()
                .id(v.getId())
                .entrepriseId(v.getEntreprise().getId())
                .entrepriseNom(v.getEntreprise().getNom())
                .date(v.getDate())
                .horaire(v.getHoraire())
                .lieu(v.getLieu())
                .description(v.getDescription())
                .statut(v.getStatut())
                .nombreParticipants(v.getNombreParticipants())
                .transport(v.getTransport())
                .pointDepart(v.getPointDepart())
                .encadrants(v.getEncadrants())
                .materiel(v.getMateriel())
                .coutEstime(v.getCoutEstime())
                .build();
    }
}
