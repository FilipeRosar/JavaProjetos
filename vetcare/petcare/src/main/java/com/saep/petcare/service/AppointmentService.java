package com.saep.petcare.service;

import com.saep.petcare.dto.appointment.AppointmentRequestDTO;
import com.saep.petcare.dto.appointment.AppointmentResponseDTO;
import com.saep.petcare.entity.Appointment;
import com.saep.petcare.entity.Pet;
import com.saep.petcare.entity.enums.AppointmentStatus;
import com.saep.petcare.repository.AppointmentRepository;
import com.saep.petcare.repository.PetRepository;
import com.saep.petcare.repository.TutorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AppointmentService {
    private final AppointmentRepository appointmentRepository;
    private final PetRepository petRepository;


    @Transactional
    public AppointmentResponseDTO schedule(AppointmentRequestDTO dto){
        Pet pet = petRepository.findById(dto.petId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Pet não encontrado"));
        if (appointmentRepository.existsByScheduledAtAndStatus(dto.scheduledAt(), AppointmentStatus.AGENDADA))
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Horario já ocupado");

        Appointment appointment = new Appointment();
        appointment.setPet(pet);
        appointment.setTutor(pet.getTutor());
        appointment.setScheduledAt(dto.scheduledAt());
        appointment.setReason(dto.reason());
        appointment.setStatus(AppointmentStatus.AGENDADA);

        return toDTO(appointmentRepository.save(appointment));
    }

    @Transactional(readOnly = true)
    public List<AppointmentResponseDTO> list(){
        return appointmentRepository.findAllByOrderByScheduledAtDesc()
                .stream().map(this::toDTO).toList();
    }

    @Transactional
    public AppointmentResponseDTO cancel(UUID id){
        Appointment a = appointmentRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Consulta não encontrada"));

        if (a.getStatus() != AppointmentStatus.AGENDADA)
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Só é possivel cancelar consultas já agendads");
        a.setStatus(AppointmentStatus.CANCELADA);
        return toDTO(a);
    }



    private AppointmentResponseDTO toDTO(Appointment a){
        return new AppointmentResponseDTO(
                a.getId(),
                a.getScheduledAt(),
                a.getReason(),
                a.getStatus(),
                a.getPet().getId(),
                a.getPet().getName(),
                a.getTutor().getId(),
                a.getTutor().getName()
        );
    }
}
