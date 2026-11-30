package com.saep.petcare.dto.tutor;

import jakarta.validation.constraints.NotBlank;

import java.util.UUID;

public record TutorResponse(
        UUID id,
        String name,
        String phone,
        String email,
        String address
) {
}
