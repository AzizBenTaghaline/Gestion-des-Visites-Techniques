package com.ecole.gestionvisites.service;

import com.ecole.gestionvisites.dto.request.VisiteRequest;
import com.ecole.gestionvisites.dto.response.VisiteResponse;
import com.ecole.gestionvisites.entity.Entreprise;
import com.ecole.gestionvisites.entity.Utilisateur;
import com.ecole.gestionvisites.entity.Visite;
import com.ecole.gestionvisites.entity.enums.Role;
import com.ecole.gestionvisites.entity.enums.StatutVisite;
import com.ecole.gestionvisites.exception.ResourceNotFoundException;
import com.ecole.gestionvisites.repository.EntrepriseRepository;
import com.ecole.gestionvisites.repository.VisiteRepository;
import com.ecole.gestionvisites.repository.UtilisateurRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class VisiteService {

    private static final String ENTITY_TYPE = "VISITE";

    @Autowired
    private VisiteRepository visiteRepository;

    @Autowired
    private EntrepriseRepository entrepriseRepository;

    @Autowired
    private UtilisateurRepository utilisateurRepository;

    @Autowired
    private MongoSyncService mongoSyncService;

    public List<VisiteResponse> getAll() {
        // Get the current user from the security context
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String currentUserEmail = auth.getName();

        Utilisateur currentUser = utilisateurRepository.findByEmail(currentUserEmail)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Utilisateur non trouvé avec l'email: " + currentUserEmail));

        List<Visite> visites;

        // Filter based on role
        if (currentUser.getRole() == Role.ADMIN) {
            // Admin sees all visites
            visites = visiteRepository.findAll();
        } else if (currentUser.getRole() == Role.ENCADRANT) {
            // Encadrant sees only their assigned visites
            visites = visiteRepository.findByEncadrant(currentUser);
        } else {
            // Etudiant sees only their assigned visites
            visites = visiteRepository.findByEtudiantsContaining(currentUser);
        }

        return visites.stream().map(this::toResponse).collect(Collectors.toList());
    }

    public VisiteResponse getById(Long id) {
        return toResponse(findOrThrow(id));
    }

    public List<VisiteResponse> getByStatut(StatutVisite statut) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String currentUserEmail = auth.getName();

        Utilisateur currentUser = utilisateurRepository.findByEmail(currentUserEmail)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Utilisateur non trouvé avec l'email: " + currentUserEmail));

        List<Visite> visites;

        if (currentUser.getRole() == Role.ADMIN) {
            visites = visiteRepository.findByStatut(statut);
        } else if (currentUser.getRole() == Role.ENCADRANT) {
            visites = visiteRepository.findByEncadrant(currentUser)
                    .stream()
                    .filter(v -> v.getStatut() == statut)
                    .collect(Collectors.toList());
        } else {
            visites = visiteRepository.findByEtudiantsContaining(currentUser)
                    .stream()
                    .filter(v -> v.getStatut() == statut)
                    .collect(Collectors.toList());
        }

        return visites.stream().map(this::toResponse).collect(Collectors.toList());
    }

    public List<VisiteResponse> getUpcoming() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String currentUserEmail = auth.getName();

        Utilisateur currentUser = utilisateurRepository.findByEmail(currentUserEmail)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Utilisateur non trouvé avec l'email: " + currentUserEmail));

        List<Visite> visites;

        if (currentUser.getRole() == Role.ADMIN) {
            visites = visiteRepository.findUpcomingVisites();
        } else if (currentUser.getRole() == Role.ENCADRANT) {
            visites = visiteRepository.findByEncadrant(currentUser)
                    .stream()
                    .filter(v -> v.getStatut() == StatutVisite.PLANIFIEE)
                    .collect(Collectors.toList());
        } else {
            visites = visiteRepository.findByEtudiantsContaining(currentUser)
                    .stream()
                    .filter(v -> v.getStatut() == StatutVisite.PLANIFIEE)
                    .collect(Collectors.toList());
        }

        return visites.stream().map(this::toResponse).collect(Collectors.toList());
    }

    public VisiteResponse create(VisiteRequest request) {
        Entreprise entreprise = entrepriseRepository.findById(request.getEntrepriseId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Entreprise non trouvée avec l'id: " + request.getEntrepriseId()));

        Visite.VisiteBuilder visiteBuilder = Visite.builder()
                .entreprise(entreprise)
                .date(request.getDate())
                .horaire(request.getHoraire())
                .lieu(request.getLieu())
                .description(request.getDescription())
                .nombreParticipants(request.getNombreParticipants())
                .transport(request.getTransport())
                .pointDepart(request.getPointDepart())
                .materiel(request.getMateriel() != null ? request.getMateriel() : new ArrayList<>())
                .coutEstime(request.getCoutEstime())
                .statut(StatutVisite.PLANIFIEE);

        // set encadrant if provided
        if (request.getEncadrantId() != null) {
            Utilisateur encadrant = utilisateurRepository.findById(request.getEncadrantId())
                    .orElseThrow(() -> new ResourceNotFoundException(
                            "Encadrant non trouvé avec l'id: " + request.getEncadrantId()));
            if (encadrant.getRole() != Role.ENCADRANT) {
                throw new IllegalArgumentException("L'utilisateur sélectionné n'est pas un encadrant.");
            }
            visiteBuilder.encadrant(encadrant);
        }

        // set etudiants if provided
        if (request.getEtudiantIds() != null && !request.getEtudiantIds().isEmpty()) {
            List<Utilisateur> etudiants = utilisateurRepository.findAllById(request.getEtudiantIds())
                    .stream()
                    .filter(u -> u.getRole() == Role.ETUDIANT)
                    .collect(Collectors.toList());
            visiteBuilder.etudiants(etudiants);
        }

        Visite visite = visiteBuilder.build();
        VisiteResponse response = toResponse(visiteRepository.save(visite));
        mongoSyncService.upsert(ENTITY_TYPE, response.getId(), response);
        return response;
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
        if (request.getEncadrantId() != null) {
            Utilisateur encadrant = utilisateurRepository.findById(request.getEncadrantId())
                    .orElseThrow(() -> new ResourceNotFoundException(
                            "Encadrant non trouvé avec l'id: " + request.getEncadrantId()));
            if (encadrant.getRole() != Role.ENCADRANT) {
                throw new IllegalArgumentException("L'utilisateur sélectionné n'est pas un encadrant.");
            }
            visite.setEncadrant(encadrant);
        }
        if (request.getEtudiantIds() != null) {
            List<Utilisateur> etudiants = utilisateurRepository.findAllById(request.getEtudiantIds())
                    .stream()
                    .filter(u -> u.getRole() == Role.ETUDIANT)
                    .collect(Collectors.toList());
            visite.setEtudiants(etudiants);
        }
        if (request.getMateriel() != null)
            visite.setMateriel(request.getMateriel());
        visite.setCoutEstime(request.getCoutEstime());

        VisiteResponse response = toResponse(visiteRepository.save(visite));
        mongoSyncService.upsert(ENTITY_TYPE, response.getId(), response);
        return response;
    }

    public VisiteResponse changerStatut(Long id, StatutVisite statut) {
        Visite visite = findOrThrow(id);
        visite.setStatut(statut);
        VisiteResponse response = toResponse(visiteRepository.save(visite));
        mongoSyncService.upsert(ENTITY_TYPE, response.getId(), response);
        return response;
    }

    public void delete(Long id) {
        findOrThrow(id);
        visiteRepository.deleteById(id);
        mongoSyncService.remove(ENTITY_TYPE, id);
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
                .encadrantId(v.getEncadrant() != null ? v.getEncadrant().getId() : null)
                .encadrantNom(v.getEncadrant() != null ? v.getEncadrant().getNom() + " " + v.getEncadrant().getPrenom()
                        : null)
                .etudiantIds(
                        v.getEtudiants() != null
                                ? v.getEtudiants().stream().map(com.ecole.gestionvisites.entity.Utilisateur::getId)
                                        .collect(Collectors.toList())
                                : new ArrayList<>())
                .etudiantNoms(v.getEtudiants() != null ? v.getEtudiants().stream()
                        .map(e -> e.getNom() + " " + e.getPrenom()).collect(Collectors.toList()) : new ArrayList<>())
                .materiel(v.getMateriel())
                .coutEstime(v.getCoutEstime())
                .build();
    }
}
