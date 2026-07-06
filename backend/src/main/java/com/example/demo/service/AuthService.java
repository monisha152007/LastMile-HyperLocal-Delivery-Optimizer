package com.example.demo.service;

import com.example.demo.dto.AuthRequestDto;
import com.example.demo.dto.AuthResponseDto;
import com.example.demo.dto.RegisterDto;
import com.example.demo.entity.SystemUser;
import com.example.demo.repository.SystemUserRepository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final SystemUserRepository systemUserRepository;
    private final JwtService jwtService;
    private final BCryptPasswordEncoder passwordEncoder;

    public AuthService(SystemUserRepository systemUserRepository,
                       JwtService jwtService,
                       BCryptPasswordEncoder passwordEncoder) {
        this.systemUserRepository = systemUserRepository;
        this.jwtService = jwtService;
        this.passwordEncoder = passwordEncoder;
    }

    public AuthResponseDto authenticate(AuthRequestDto dto) {

        SystemUser user = systemUserRepository.findByUsername(dto.getUsername())
                .orElseThrow(() -> new RuntimeException("Invalid username or password"));

        if (!passwordEncoder.matches(dto.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid username or password");
        }

        String token = jwtService.generateToken(
                user.getUsername(),
                user.getRole().name()
        );

        return new AuthResponseDto(
                token,
                user.getUsername(),
                user.getRole().name()
        );
    }

    public String register(RegisterDto dto) {

        if (systemUserRepository.findByUsername(dto.getUsername()).isPresent()) {
            throw new RuntimeException("Username already exists");
        }

        SystemUser user = new SystemUser();

        user.setUsername(dto.getUsername());
        user.setPassword(passwordEncoder.encode(dto.getPassword()));

        // Remove these if your entity doesn't have them
        user.setFullName(dto.getFullName());
        user.setEmail(dto.getEmail());

        user.setRole(dto.getRole());
        user.setActive(true);

        systemUserRepository.save(user);

        return "User registered successfully";
    }
}