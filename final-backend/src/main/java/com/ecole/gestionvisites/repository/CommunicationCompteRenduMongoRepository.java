package com.ecole.gestionvisites.repository;

import com.ecole.gestionvisites.document.CommunicationCompteRenduMongo;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface CommunicationCompteRenduMongoRepository
        extends MongoRepository<CommunicationCompteRenduMongo, String> {
}
