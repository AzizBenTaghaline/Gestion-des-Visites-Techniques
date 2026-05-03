package com.ecole.gestionvisites.repository;

import com.ecole.gestionvisites.document.PersonneDirectory;
import com.ecole.gestionvisites.entity.enums.Role;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;
import java.util.Optional;

public interface PersonneDirectoryRepository extends MongoRepository<PersonneDirectory, String> {
    List<PersonneDirectory> findByRoleAndActifTrue(Role role);

    List<PersonneDirectory> findByActifTrue();

    Optional<PersonneDirectory> findByEmail(String email);
}
