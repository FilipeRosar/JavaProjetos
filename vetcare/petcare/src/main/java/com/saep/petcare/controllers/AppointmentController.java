package com.saep.petcare.controllers;

import com.saep.petcare.dto.appointment.AppointmentRequestDTO;
import com.saep.petcare.dto.appointment.AppointmentResponseDTO;
import com.saep.petcare.service.AppointmentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/appointments")
@RequiredArgsConstructor
public class AppointmentController {
    private final AppointmentService service;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public AppointmentResponseDTO schedule(@Valid @RequestBody AppointmentRequestDTO dto){
        return service.schedule(dto);
    }

    @GetMapping
    public List<AppointmentResponseDTO> list(){
        return service.list();
    }

    @PatchMapping("/{id}/cancel")
    public AppointmentResponseDTO cancel(@PathVariable UUID id){
        return service.cancel(id);
    }
}
