package com.ecole.gestionvisites.repository;

import com.ecole.gestionvisites.document.EntrepriseMongo;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface EntrepriseMongoRepository extends MongoRepository<EntrepriseMongo, String> {
}
