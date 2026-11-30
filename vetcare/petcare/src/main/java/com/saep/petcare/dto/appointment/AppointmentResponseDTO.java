package com.saep.petcare.dto.appointment;

import com.saep.petcare.entity.enums.AppointmentStatus;

import java.time.LocalDateTime;
import java.util.UUID;

public record AppointmentResponseDTO(
        UUID id,
        LocalDateTime scheduledAt,
        String reason,
        AppointmentStatus status,
        UUID petId,
        String petName,
        UUID tutorId,
        String tutorName
) {
}
