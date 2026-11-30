package com.saep.petcare.controllers;


import com.saep.petcare.dto.tutor.TutorDTO;
import com.saep.petcare.dto.tutor.TutorResponse;
import com.saep.petcare.service.TutorService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tutors")
@RequiredArgsConstructor
public class TutorController {
    private final TutorService service;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public TutorResponse create(@Valid @RequestBody TutorDTO d){
        return service.create(d);
    }
    @GetMapping
    public List<TutorResponse> list(){
        return service.list();
    }

}
