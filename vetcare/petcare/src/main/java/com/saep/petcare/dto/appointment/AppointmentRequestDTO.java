package com.saep.petcare.dto.appointment;

import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.LocalDateTime;
import java.util.UUID;

public record AppointmentRequestDTO(
        @NotNull
        UUID petId,
        @NotNull
        @Future
        LocalDateTime scheduledAt,
        @NotNull
        @Size(max = 255)
        String reason
) {
}
