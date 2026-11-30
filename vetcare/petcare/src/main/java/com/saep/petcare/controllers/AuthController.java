package com.saep.petcare.controllers;

import com.saep.petcare.dto.auth.LoginRequestDTO;
import com.saep.petcare.dto.auth.RegisterRequestDTO;
import com.saep.petcare.dto.auth.UserResponse;
import com.saep.petcare.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {
    private final AuthService service;

    @PostMapping("/register")
    public UserResponse register(@Valid @RequestBody RegisterRequestDTO dto){
        return service.register(dto);
    }
    @PostMapping("/login")
    public UserResponse login(@Valid @RequestBody LoginRequestDTO dto){
        return service.login(dto);
    }
}
