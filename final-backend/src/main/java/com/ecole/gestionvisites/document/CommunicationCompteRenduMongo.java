package com.ecole.gestionvisites.document;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "communication_comptes_rendus")
public class CommunicationCompteRenduMongo {

    @Id
    private String id;

    private String sourceId;

    private Map<String, Object> payload;

    private LocalDateTime updatedAt;
}
