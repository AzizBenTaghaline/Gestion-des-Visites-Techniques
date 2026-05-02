package com.ecole.gestionvisites;

import com.ecole.gestionvisites.entity.*;
import com.ecole.gestionvisites.entity.enums.*;
import com.ecole.gestionvisites.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@SpringBootApplication
public class GestionVisitesApplication {

    public static void main(String[] args) {
        SpringApplication.run(GestionVisitesApplication.class, args);
    }

    @Bean
    public CommandLineRunner loadData(
            UtilisateurRepository utilisateurRepo,
            EntrepriseRepository entrepriseRepo,
            VisiteRepository visiteRepo,
            ActiviteRepository activiteRepo,
            NotificationRepository notificationRepo,
            PasswordEncoder encoder) {

        return args -> {

            // ===== UTILISATEURS =====
            Utilisateur admin = Utilisateur.builder()
                    .nom("Admin").prenom("Système")
                    .email("admin@ecole.fr")
                    .motDePasse(encoder.encode("admin123"))
                    .role(Role.ADMIN).build();

            Utilisateur encadrant = Utilisateur.builder()
                    .nom("Blanc").prenom("Laurent")
                    .email("l.blanc@ecole.fr")
                    .motDePasse(encoder.encode("encadrant123"))
                    .role(Role.ENCADRANT).build();

            Utilisateur etudiant1 = Utilisateur.builder()
                    .nom("Martin").prenom("Sophie")
                    .email("s.martin@ecole.fr")
                    .motDePasse(encoder.encode("etudiant123"))
                    .role(Role.ETUDIANT).build();

            Utilisateur etudiant2 = Utilisateur.builder()
                    .nom("Dupont").prenom("Thomas")
                    .email("t.dupont@ecole.fr")
                    .motDePasse(encoder.encode("etudiant123"))
                    .role(Role.ETUDIANT).build();

            utilisateurRepo.saveAll(List.of(admin, encadrant, etudiant1, etudiant2));

            // ===== ENTREPRISES =====
            Entreprise techno = Entreprise.builder()
                    .nom("TechnoIndustrie SA")
                    .secteur("Industrie 4.0")
                    .statut(StatutEntreprise.VALIDEE)
                    .responsable("Jean Dupont")
                    .email("contact@technoindustrie.fr")
                    .telephone("+33 1 23 45 67 89")
                    .adresse("12 Avenue de l'Innovation, 75001 Paris")
                    .description("Leader européen en solutions d'automatisation industrielle")
                    .build();

            Entreprise biotech = Entreprise.builder()
                    .nom("BioTech Labs")
                    .secteur("Biotechnologie")
                    .statut(StatutEntreprise.VALIDEE)
                    .responsable("Marie Curie")
                    .email("contact@biotechlabs.fr")
                    .telephone("+33 4 56 78 90 12")
                    .adresse("45 Rue de la Science, 69001 Lyon")
                    .description("Laboratoire de recherche en biotechnologie médicale")
                    .build();

            Entreprise greenEnergy = Entreprise.builder()
                    .nom("GreenEnergy Solutions")
                    .secteur("Énergies Renouvelables")
                    .statut(StatutEntreprise.EN_ATTENTE)
                    .responsable("Pierre Bernard")
                    .email("info@greenenergy.fr")
                    .telephone("+33 5 67 89 01 23")
                    .adresse("8 Boulevard Solaire, 33000 Bordeaux")
                    .description("Spécialiste en solutions d'énergie solaire et éolienne")
                    .build();

            entrepriseRepo.saveAll(List.of(techno, biotech, greenEnergy));

            // ===== VISITES =====
            Visite visite1 = Visite.builder()
                    .entreprise(techno)
                    .date(LocalDate.of(2026, 5, 15))
                    .horaire("09:00 - 16:00")
                    .lieu("12 Avenue de l'Innovation, 75001 Paris")
                    .description("Visite des ateliers de production robotique et lignes d'assemblage automatisées")
                    .statut(StatutVisite.PLANIFIEE)
                    .nombreParticipants(28)
                    .transport("Bus scolaire")
                    .pointDepart("École d'ingénieurs - Entrée principale")
                    .encadrants(List.of("Dr. Laurent Blanc", "Prof. Anne Rousseau"))
                    .materiel(List.of("EPI obligatoires", "Carnets de notes", "Appareils photo"))
                    .coutEstime(450.0)
                    .build();

            Visite visite2 = Visite.builder()
                    .entreprise(biotech)
                    .date(LocalDate.of(2026, 6, 10))
                    .horaire("10:00 - 15:00")
                    .lieu("45 Rue de la Science, 69001 Lyon")
                    .description("Découverte des laboratoires de recherche et des procédés de fabrication")
                    .statut(StatutVisite.PLANIFIEE)
                    .nombreParticipants(20)
                    .transport("Train TGV")
                    .pointDepart("Gare Part-Dieu - Lyon")
                    .encadrants(List.of("Dr. Laurent Blanc"))
                    .materiel(List.of("Blouses blanches", "Lunettes de protection", "Badges d'accès"))
                    .coutEstime(680.0)
                    .build();

            visiteRepo.saveAll(List.of(visite1, visite2));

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

            activiteRepo.saveAll(List.of(act1, act2, act3, act4));

            // ===== NOTIFICATIONS =====
            Notification notif1 = Notification.builder()
                    .titre("Rappel : Visite TechnoIndustrie dans 7 jours")
                    .message("N'oubliez pas de préparer vos EPI pour la visite du 15 mai 2026.")
                    .type(Notification.TypeNotification.RAPPEL)
                    .destinataires(List.of(Role.ETUDIANT, Role.ENCADRANT))
                    .visite(visite1)
                    .date(LocalDateTime.now())
                    .build();

            Notification notif2 = Notification.builder()
                    .titre("Nouvelle entreprise partenaire")
                    .message("GreenEnergy Solutions a soumis sa candidature pour devenir partenaire.")
                    .type(Notification.TypeNotification.ANNONCE)
                    .destinataires(List.of(Role.ADMIN))
                    .date(LocalDateTime.now())
                    .build();

            notificationRepo.saveAll(List.of(notif1, notif2));

            // ===== RÉSUMÉ =====
            System.out.println("\n========================================");
            System.out.println("  ✅ Données de test chargées avec succès");
            System.out.println("========================================");
            System.out.println("  Comptes disponibles:");
            System.out.println("  👤 Admin     : admin@ecole.fr     / admin123");
            System.out.println("  👤 Encadrant : l.blanc@ecole.fr   / encadrant123");
            System.out.println("  👤 Etudiant  : s.martin@ecole.fr  / etudiant123");
            System.out.println("----------------------------------------");
            System.out.println("  🌐 API     : http://localhost:8081");
            System.out.println("  🗄️  H2 DB  : http://localhost:8081/h2-console");
            System.out.println("  📋 Login   : POST /api/auth/login");
            System.out.println("========================================\n");
        };
    }
}
