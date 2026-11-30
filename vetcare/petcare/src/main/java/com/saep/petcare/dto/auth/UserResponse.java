package com.saep.petcare.dto.auth;

import java.util.UUID;

public record UserResponse(
        UUID id,
        String name
) {
}
