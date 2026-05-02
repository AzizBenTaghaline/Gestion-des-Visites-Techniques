package com.ecole.gestionvisites.dto.request;

import com.ecole.gestionvisites.entity.Notification.TypeNotification;
import com.ecole.gestionvisites.entity.enums.Role;
import jakarta.validation.constraints.*;
import lombok.Data;
import java.util.List;

@Data
public class NotificationRequest {

    @NotBlank(message = "Le titre est obligatoire")
    private String titre;

    @NotBlank(message = "Le message est obligatoire")
    private String message;

    @NotNull(message = "Le type de notification est obligatoire")
    private TypeNotification type;

    @NotNull(message = "Au moins un destinataire est obligatoire")
    private List<Role> destinataires;

    private Long visiteId;
}
