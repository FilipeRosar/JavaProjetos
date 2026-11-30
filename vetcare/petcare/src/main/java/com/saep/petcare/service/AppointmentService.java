package com.saep.petcare.service;

import com.saep.petcare.entity.Appointment;
import com.saep.petcare.repository.AppointmentRepository;
import com.saep.petcare.repository.PetRepository;
import com.saep.petcare.repository.TutorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AppointmentService {
    private final AppointmentRepository appointmentRepository;
    private final TutorRepository tutorRepository;
    private final PetRepository petRepository;


    public Appointment agendar()
}
