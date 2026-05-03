package com.ecole.gestionvisites;

import com.ecole.gestionvisites.entity.*;
import com.ecole.gestionvisites.entity.enums.*;
import com.ecole.gestionvisites.entity.enums.Departement;
import com.ecole.gestionvisites.repository.*;
import com.ecole.gestionvisites.document.PersonneDirectory;
import com.ecole.gestionvisites.service.MongoSyncService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@SpringBootApplication
public class GestionVisitesApplication {

        public static void main(String[] args) {
                SpringApplication.run(GestionVisitesApplication.class, args);
        }

        @Bean
        public CommandLineRunner loadData(
                        UtilisateurRepository utilisateurRepo,
                        PersonneDirectoryRepository personneDirectoryRepository,
                        EntrepriseRepository entrepriseRepo,
                        VisiteRepository visiteRepo,
                        ActiviteRepository activiteRepo,
                        NotificationRepository notificationRepo,
                        CompteRenduRepository compteRenduRepository,
                        EvaluationRepository evaluationRepository,
                        MongoSyncService mongoSyncService,
                        PasswordEncoder encoder) {

                return args -> {

                        // ===== UTILISATEURS =====
                        Utilisateur admin = Utilisateur.builder()
                                        .nom("Admin").prenom("Tunisie")
                                        .email("admin@ecole.tn")
                                        .motDePasse(encoder.encode("admin123"))
                                        .role(Role.ADMIN).build();

                        Utilisateur encadrant = Utilisateur.builder()
                                        .nom("Ben Ali").prenom("Amine")
                                        .email("amine.benali@ecole.tn")
                                        .motDePasse(encoder.encode("encadrant123"))
                                        .role(Role.ENCADRANT).build();

                        Utilisateur encadrant2 = Utilisateur.builder()
                                        .nom("Trabelsi").prenom("Nour")
                                        .email("nour.trabelsi@ecole.tn")
                                        .motDePasse(encoder.encode("encadrant123"))
                                        .role(Role.ENCADRANT).build();

                        Utilisateur encadrant3 = Utilisateur.builder()
                                        .nom("Gharbi").prenom("Hichem")
                                        .email("hichem.gharbi@ecole.tn")
                                        .motDePasse(encoder.encode("encadrant123"))
                                        .role(Role.ENCADRANT).build();

                        Utilisateur etudiant1 = Utilisateur.builder()
                                        .nom("Jlassi").prenom("Salma")
                                        .email("salma.jlassi@ecole.tn")
                                        .motDePasse(encoder.encode("etudiant123"))
                                        .role(Role.ETUDIANT).build();

                        Utilisateur etudiant2 = Utilisateur.builder()
                                        .nom("Masmoudi").prenom("Youssef")
                                        .email("youssef.masmoudi@ecole.tn")
                                        .motDePasse(encoder.encode("etudiant123"))
                                        .role(Role.ETUDIANT).build();

                        Utilisateur etudiant3 = Utilisateur.builder()
                                        .nom("Chaari").prenom("Ala")
                                        .email("ala.chaari@ecole.tn")
                                        .motDePasse(encoder.encode("etudiant123"))
                                        .role(Role.ETUDIANT).build();

                        Utilisateur etudiant4 = Utilisateur.builder()
                                        .nom("Sassi").prenom("Mariem")
                                        .email("mariem.sassi@ecole.tn")
                                        .motDePasse(encoder.encode("etudiant123"))
                                        .role(Role.ETUDIANT).build();

                        Utilisateur etudiant5 = Utilisateur.builder()
                                        .nom("Bouzid").prenom("Ahmed")
                                        .email("ahmed.bouzid@ecole.tn")
                                        .motDePasse(encoder.encode("etudiant123"))
                                        .role(Role.ETUDIANT).build();

                        Utilisateur etudiant6 = Utilisateur.builder()
                                        .nom("Kefi").prenom("Lina")
                                        .email("lina.kefi@ecole.tn")
                                        .motDePasse(encoder.encode("etudiant123"))
                                        .role(Role.ETUDIANT).build();

                        List<Utilisateur> savedUsers = utilisateurRepo.saveAll(List.of(
                                        admin, encadrant, encadrant2, encadrant3,
                                        etudiant1, etudiant2, etudiant3, etudiant4, etudiant5, etudiant6));

                        if (personneDirectoryRepository.count() == 0) {
                                List<PersonneDirectory> personnes = new ArrayList<>();
                                for (Utilisateur u : savedUsers) {
                                        if (u.getRole() == Role.ENCADRANT || u.getRole() == Role.ETUDIANT) {
                                                personnes.add(PersonneDirectory.builder()
                                                                .utilisateurId(u.getId())
                                                                .nom(u.getNom())
                                                                .prenom(u.getPrenom())
                                                                .email(u.getEmail())
                                                                .role(u.getRole())
                                                                .actif(u.isActif())
                                                                .build());
                                        }
                                }
                                personneDirectoryRepository.saveAll(personnes);
                        }

                        // ===== ENTREPRISES =====
                        Entreprise techno = Entreprise.builder()
                                        .nom("Mechatronic Tunisia")
                                        .departement(Departement.MECATRONIQUE)
                                        .statut(StatutEntreprise.VALIDEE)
                                        .responsable("Sami Ben Youssef")
                                        .email("contact@mechatronic.tn")
                                        .telephone("+216 71 230 110")
                                        .adresse("Zone industrielle, Ben Arous, Tunisie")
                                        .description("Solutions tunisiennes en automatisation et robotique")
                                        .build();

                        Entreprise biotech = Entreprise.builder()
                                        .nom("Infotronique Sfax")
                                        .departement(Departement.INFOTRONIQUE)
                                        .statut(StatutEntreprise.VALIDEE)
                                        .responsable("Hela Triki")
                                        .email("contact@infotronique-sfax.tn")
                                        .telephone("+216 74 401 222")
                                        .adresse("Route de l'aeroport km 4, Sfax, Tunisie")
                                        .description("Developpement de systemes embarques et IoT")
                                        .build();

                        Entreprise greenEnergy = Entreprise.builder()
                                        .nom("Smart Code Tunis")
                                        .departement(Departement.INFORMATIQUE)
                                        .statut(StatutEntreprise.EN_ATTENTE)
                                        .responsable("Riadh Karray")
                                        .email("info@smartcode.tn")
                                        .telephone("+216 70 155 333")
                                        .adresse("Les Berges du Lac 2, Tunis, Tunisie")
                                        .description("Edition logicielle et transformation digitale")
                                        .build();

                        List<Entreprise> savedEntreprises = entrepriseRepo
                                        .saveAll(List.of(techno, biotech, greenEnergy));

                        for (Entreprise e : savedEntreprises) {
                                mongoSyncService.upsert("ENTREPRISE", e.getId(), e);
                        }

                        // ===== VISITES =====
                        Visite visite1 = Visite.builder()
                                        .entreprise(techno)
                                        .date(LocalDate.of(2026, 5, 15))
                                        .horaire("09:00 - 14:00")
                                        .lieu("Zone industrielle, Ben Arous")
                                        .description("Visite des chaines de production mecatroniques")
                                        .statut(StatutVisite.PLANIFIEE)
                                        .nombreParticipants(28)
                                        .transport("Bus universitaire")
                                        .pointDepart("ENIT - Campus universitaire")
                                        .encadrant(encadrant)
                                        .etudiants(List.of(etudiant1, etudiant2, etudiant3))
                                        .materiel(List.of("Casque", "Carnet", "Badge visiteur"))
                                        .coutEstime(320.0)
                                        .build();

                        Visite visite2 = Visite.builder()
                                        .entreprise(biotech)
                                        .date(LocalDate.of(2026, 6, 10))
                                        .horaire("08:30 - 13:30")
                                        .lieu("Sfax Technopark, Sfax")
                                        .description("Decouverte des systemes embarques et des projets IoT")
                                        .statut(StatutVisite.PLANIFIEE)
                                        .nombreParticipants(20)
                                        .transport("Train Tunis-Sfax")
                                        .pointDepart("Gare de Tunis")
                                        .encadrant(encadrant2)
                                        .etudiants(List.of(etudiant4, etudiant5, etudiant6))
                                        .materiel(List.of("PC portable", "Badge", "Bloc notes"))
                                        .coutEstime(540.0)
                                        .build();

                        List<Visite> savedVisites = visiteRepo.saveAll(List.of(visite1, visite2));

                        for (Visite v : savedVisites) {
                                mongoSyncService.upsert("VISITE", v.getId(), v);
                        }

                        // ===== ACTIVITES pour visite1 =====
                        Activite act1 = Activite.builder()
                                        .visite(visite1)
                                        .titre("Accueil et présentation de l'entreprise")
                                        .description("Présentation institutionnelle et historique de TechnoIndustrie")
                                        .heureDebut("09:00")
                                        .heureFin("10:00")
                                        .intervenant("Jean Dupont - DRH")
                                        .statut(Activite.StatutActivite.A_VENIR)
                                        .build();

                        Activite act2 = Activite.builder()
                                        .visite(visite1)
                                        .titre("Visite des ateliers de production")
                                        .description("Tour guidé des lignes de fabrication robotisées")
                                        .heureDebut("10:00")
                                        .heureFin("12:30")
                                        .intervenant("Marc Legrand - Responsable Production")
                                        .statut(Activite.StatutActivite.A_VENIR)
                                        .build();

                        Activite act3 = Activite.builder()
                                        .visite(visite1)
                                        .titre("Déjeuner et échanges")
                                        .description("Repas avec les ingénieurs de l'entreprise")
                                        .heureDebut("12:30")
                                        .heureFin("14:00")
                                        .intervenant("Équipe R&D")
                                        .statut(Activite.StatutActivite.A_VENIR)
                                        .build();

                        Activite act4 = Activite.builder()
                                        .visite(visite1)
                                        .titre("Atelier technologique")
                                        .description("Démonstration de programmation de robots industriels")
                                        .heureDebut("14:00")
                                        .heureFin("16:00")
                                        .intervenant("Ing. Sylvie Morin")
                                        .statut(Activite.StatutActivite.A_VENIR)
                                        .build();

                        List<Activite> savedActivites = activiteRepo.saveAll(List.of(act1, act2, act3, act4));

                        // ===== NOTIFICATIONS =====
                        Notification notif1 = Notification.builder()
                                        .titre("Rappel : Visite Mechatronic Tunisia")
                                        .message("Preparer vos badges visiteurs et confirmer la presence avant la visite.")
                                        .type(Notification.TypeNotification.RAPPEL)
                                        .destinataires(List.of(Role.ETUDIANT, Role.ENCADRANT))
                                        .visite(visite1)
                                        .date(LocalDateTime.now())
                                        .build();

                        Notification notif2 = Notification.builder()
                                        .titre("Nouvelle entreprise partenaire")
                                        .message("Smart Code Tunis a soumis sa candidature pour devenir partenaire.")
                                        .type(Notification.TypeNotification.ANNONCE)
                                        .destinataires(List.of(Role.ADMIN))
                                        .date(LocalDateTime.now())
                                        .build();

                        List<Notification> savedNotifications = notificationRepo.saveAll(List.of(notif1, notif2));

                        for (Notification n : savedNotifications) {
                                mongoSyncService.upsert("NOTIFICATION", n.getId(), n);
                        }

                        for (CompteRendu cr : compteRenduRepository.findAll()) {
                                mongoSyncService.upsert("COMPTE_RENDU", cr.getId(), cr);
                        }

                        // ===== RÉSUMÉ =====
                        System.out.println("\n========================================");
                        System.out.println("  ✅ Données de test chargées avec succès");
                        System.out.println("========================================");
                        System.out.println("  Comptes disponibles:");
                        System.out.println("  👤 Admin     : admin@ecole.tn             / admin123");
                        System.out.println("  👤 Encadrant : amine.benali@ecole.tn      / encadrant123");
                        System.out.println("  👤 Etudiant  : salma.jlassi@ecole.tn      / etudiant123");
                        System.out.println("----------------------------------------");
                        System.out.println("  🌐 API     : http://localhost:8083");
                        System.out.println("  🗄️  H2 DB  : http://localhost:8083/h2-console");
                        System.out.println("  📋 Login   : POST /api/auth/login");
                        System.out.println("========================================\n");
                };
        }
}
