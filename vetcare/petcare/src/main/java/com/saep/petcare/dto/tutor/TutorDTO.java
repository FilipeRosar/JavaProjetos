package com.saep.petcare.dto.tutor;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record TutorDTO(
        @NotBlank
        @Size(max = 100)
        String name,

        @NotBlank
        @Size(max = 20)
        String phone,

        @NotBlank
        @Email
        String email,

        @NotBlank
        String address
) {
}
