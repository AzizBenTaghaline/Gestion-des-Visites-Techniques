package com.ecole.gestionvisites.service;

import com.ecole.gestionvisites.document.PersonneDirectory;
import com.ecole.gestionvisites.dto.response.PersonneResponse;
import com.ecole.gestionvisites.entity.enums.Role;
import com.ecole.gestionvisites.repository.PersonneDirectoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class PersonneService {

    @Autowired
    private PersonneDirectoryRepository personneDirectoryRepository;

    public List<PersonneResponse> getActives(Role role) {
        List<PersonneDirectory> personnes = role != null
                ? personneDirectoryRepository.findByRoleAndActifTrue(role)
                : personneDirectoryRepository.findByActifTrue();

        return personnes.stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    private PersonneResponse toResponse(PersonneDirectory p) {
        return PersonneResponse.builder()
                .utilisateurId(p.getUtilisateurId())
                .nom(p.getNom())
                .prenom(p.getPrenom())
                .email(p.getEmail())
                .role(p.getRole())
                .build();
    }
}
