package com.saep.petcare.dto.pet;

import java.time.LocalDate;
import java.util.UUID;

public record PetResponseDTO(
        UUID id,
        String name,
        String species,
        String breed,
        LocalDate dataNascimento,
        UUID tutorId,
        String tutorName
) {
}
