package com.saep.petcare.dto.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record LoginRequestDTO(
        @Email
        @NotBlank
        String email,
        @NotBlank
        @Size(max = 16)
        String password
) {
}
