package com.saep.petcare.service;


import com.saep.petcare.dto.pet.PetDTO;
import com.saep.petcare.dto.pet.PetResponseDTO;
import com.saep.petcare.entity.Pet;
import com.saep.petcare.entity.Tutor;
import com.saep.petcare.repository.PetRepository;
import com.saep.petcare.repository.TutorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PetService {
    private final PetRepository repo;
    private final TutorRepository tutorRepository;

    @Transactional
    public PetResponseDTO create(PetDTO dto){
        Tutor tutor = tutorRepository.findById(dto.tutorId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Tutor não encontrado"));

        Pet p = new Pet();
        p.setName(dto.name());
        p.setSpecies(dto.species());
        p.setBreed(dto.breed());
        p.setDataNascimento(dto.dataNascimento());
        p.setTutor(tutor);
        return toDto(repo.save(p));
    }

    @Transactional
    public List<PetResponseDTO> list(){
        return repo.findAll(Sort.by("name"))
                .stream()
                .map(this::toDto)
                .toList();
    }


    private PetResponseDTO toDto(Pet p){
        return new PetResponseDTO(
                p.getId(),
                p.getName(),
                p.getSpecies(),
                p.getBreed(),
                p.getDataNascimento(),
                p.getTutor().getId(),
                p.getTutor().getName()
        );
    }

}
