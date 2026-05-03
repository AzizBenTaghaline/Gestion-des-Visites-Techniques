package com.ecole.gestionvisites.repository;

import com.ecole.gestionvisites.document.CommunicationNotificationMongo;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface CommunicationNotificationMongoRepository
        extends MongoRepository<CommunicationNotificationMongo, String> {
}
