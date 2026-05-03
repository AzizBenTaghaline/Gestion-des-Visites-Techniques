package com.ecole.gestionvisites.dto.response;

import com.ecole.gestionvisites.entity.Notification.TypeNotification;
import com.ecole.gestionvisites.entity.enums.Role;
import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
public class NotificationResponse {
    private Long id;
    private String titre;
    private String message;
    private LocalDateTime date;
    private TypeNotification type;
    private List<Role> destinataires;
    private Long visiteId;
}
