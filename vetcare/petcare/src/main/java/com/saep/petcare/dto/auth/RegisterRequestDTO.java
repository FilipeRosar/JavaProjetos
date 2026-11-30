package com.saep.petcare.dto.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record RegisterRequestDTO(
        @NotNull
        @Size(max = 100)
        String name,
        @Email(message = "Email não está no formato correto")
        @NotNull
        @Size(max = 100)
        String email,

        @NotNull
        String cpf,

        @NotNull
        String password

) {
}
