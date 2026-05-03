package com.ecole.gestionvisites.repository;

import com.ecole.gestionvisites.document.VisiteMongo;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface VisiteMongoRepository extends MongoRepository<VisiteMongo, String> {
}
