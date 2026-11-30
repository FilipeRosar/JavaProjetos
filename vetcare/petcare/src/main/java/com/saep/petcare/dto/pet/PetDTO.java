package com.saep.petcare.dto.pet;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PastOrPresent;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;
import java.util.UUID;

public record PetDTO(
        @NotBlank
        @Size(max = 100)
        String name,

        @NotBlank
        String species,

        String breed,

        @NotNull
        @PastOrPresent
        LocalDate dataNascimento,

        @NotNull
        UUID tutorId
) {
}
