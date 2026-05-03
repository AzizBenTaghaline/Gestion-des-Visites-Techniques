package com.ecole.gestionvisites.dto.response;

import com.ecole.gestionvisites.entity.enums.Role;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class PersonneResponse {
    private Long utilisateurId;
    private String nom;
    private String prenom;
    private String email;
    private Role role;
}
