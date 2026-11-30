package com.saep.petcare.controllers;


import com.saep.petcare.dto.pet.PetDTO;
import com.saep.petcare.dto.pet.PetResponseDTO;
import com.saep.petcare.service.PetService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RequestMapping("/api/pets")
@RestController
@RequiredArgsConstructor
public class PetController {
    private final PetService petService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public PetResponseDTO create(@Valid @RequestBody PetDTO dto){
        return petService.create(dto);
    }

    @GetMapping
    public List<PetResponseDTO> list(){
        return petService.list();
    }
}
