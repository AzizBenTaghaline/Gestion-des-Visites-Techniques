package com.ecole.gestionvisites.service;

import com.ecole.gestionvisites.document.CommunicationCompteRenduMongo;
import com.ecole.gestionvisites.document.CommunicationNotificationMongo;
import com.ecole.gestionvisites.document.EntrepriseMongo;
import com.ecole.gestionvisites.document.VisiteMongo;
import com.ecole.gestionvisites.repository.CommunicationCompteRenduMongoRepository;
import com.ecole.gestionvisites.repository.CommunicationNotificationMongoRepository;
import com.ecole.gestionvisites.repository.EntrepriseMongoRepository;
import com.ecole.gestionvisites.repository.VisiteMongoRepository;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Map;

@Service
public class MongoSyncService {

    @Autowired
    private EntrepriseMongoRepository entrepriseMongoRepository;

    @Autowired
    private VisiteMongoRepository visiteMongoRepository;

    @Autowired
    private CommunicationNotificationMongoRepository communicationNotificationMongoRepository;

    @Autowired
    private CommunicationCompteRenduMongoRepository communicationCompteRenduMongoRepository;

    @Autowired
    private ObjectMapper objectMapper;

    public void upsert(String type, Long id, Object payloadSource) {
        if (id == null || payloadSource == null) {
            return;
        }

        Map<String, Object> payload = objectMapper.convertValue(payloadSource,
                new TypeReference<Map<String, Object>>() {
                });

        String key = buildKey(type, id);
        LocalDateTime now = LocalDateTime.now();

        switch (type) {
            case "ENTREPRISE" -> entrepriseMongoRepository.save(EntrepriseMongo.builder()
                    .id(key)
                    .sourceId(String.valueOf(id))
                    .payload(payload)
                    .updatedAt(now)
                    .build());
            case "VISITE" -> visiteMongoRepository.save(VisiteMongo.builder()
                    .id(key)
                    .sourceId(String.valueOf(id))
                    .payload(payload)
                    .updatedAt(now)
                    .build());
            case "NOTIFICATION" ->
                communicationNotificationMongoRepository.save(CommunicationNotificationMongo.builder()
                        .id(key)
                        .sourceId(String.valueOf(id))
                        .payload(payload)
                        .updatedAt(now)
                        .build());
            case "COMPTE_RENDU" -> communicationCompteRenduMongoRepository.save(CommunicationCompteRenduMongo.builder()
                    .id(key)
                    .sourceId(String.valueOf(id))
                    .payload(payload)
                    .updatedAt(now)
                    .build());
            default -> {
                // Unsupported type.
            }
        }
    }

    public void remove(String type, Long id) {
        if (id == null) {
            return;
        }
        String key = buildKey(type, id);

        switch (type) {
            case "ENTREPRISE" -> entrepriseMongoRepository.deleteById(key);
            case "VISITE" -> visiteMongoRepository.deleteById(key);
            case "NOTIFICATION" -> communicationNotificationMongoRepository.deleteById(key);
            case "COMPTE_RENDU" -> communicationCompteRenduMongoRepository.deleteById(key);
            default -> {
                // Unsupported type.
            }
        }
    }

    private String buildKey(String type, Long id) {
        return type + ":" + id;
    }
}
