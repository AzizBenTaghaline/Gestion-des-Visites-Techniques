package com.ecole.gestionvisites.document;

import com.ecole.gestionvisites.entity.enums.Role;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "personnes")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PersonneDirectory {

    @Id
    private String id;

    private Long utilisateurId;
    private String nom;
    private String prenom;
    private String email;
    private Role role;
    private boolean actif;
}
