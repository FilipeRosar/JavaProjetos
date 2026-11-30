package com.saep.petcare.service;

import com.saep.petcare.dto.tutor.TutorDTO;
import com.saep.petcare.dto.tutor.TutorResponse;
import com.saep.petcare.entity.Tutor;
import com.saep.petcare.repository.TutorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TutorService {
    private final TutorRepository repo;

    public TutorResponse create(TutorDTO dto){
        Tutor t = new Tutor();
        t.setName(dto.name());
        t.setPhone(dto.phone());
        t.setAddress(dto.address());
        t.setEmail(dto.email());
        return toDto(repo.save(t));
    }

    public List<TutorResponse> list(){
        return  repo.findAll(Sort.by("name")).stream()
                .map(this::toDto)
                .toList();
    }

    private TutorResponse toDto(Tutor t){
        return new TutorResponse(
                t.getId(),
                t.getName(),
                t.getPhone(),
                t.getEmail(),
                t.getAddress()
        );
    }
}
