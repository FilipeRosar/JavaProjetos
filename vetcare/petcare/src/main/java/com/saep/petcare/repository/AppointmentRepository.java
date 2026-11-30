package com.saep.petcare.repository;

import com.saep.petcare.entity.Appointment;
import com.saep.petcare.entity.enums.AppointmentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, UUID> {
    boolean existsByScheduledAtAndStatus(LocalDateTime scheduledAt, AppointmentStatus status);

    List<Appointment> findAllByOrderByScheduledAtDesc();

    List<Appointment> id(UUID id);
}
