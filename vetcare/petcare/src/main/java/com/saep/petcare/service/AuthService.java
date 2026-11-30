package com.saep.petcare.service;

import com.saep.petcare.dto.auth.LoginRequestDTO;
import com.saep.petcare.dto.auth.RegisterRequestDTO;
import com.saep.petcare.dto.auth.UserResponse;
import com.saep.petcare.repository.UserRepository;
import com.saep.petcare.security.SecurityConfig;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import com.saep.petcare.entity.Users;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final UserRepository userRepo;
    private final PasswordEncoder encoder;

    public UserResponse register(RegisterRequestDTO dto){
        if (userRepo.findByEmail(dto.email()).isPresent())
            throw new ResponseStatusException(HttpStatus.CONFLICT, "E-mail já cadastrado");
        Users user = new Users();

        user.setName(dto.name());
        user.setEmail(dto.email());
        user.setPasswordHash(encoder.encode(dto.password()));
        user.setCpf(dto.cpf());
        user = userRepo.save(user);

        return new UserResponse(user.getId(),user.getName());
    }
    public UserResponse login(LoginRequestDTO dto){
        Users users = userRepo.findByEmail(dto.email())
                .filter(x -> encoder.matches(dto.password(), x.getPasswordHash()))
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED));
        return new UserResponse(users.getId(), users.getName());
    }
}
