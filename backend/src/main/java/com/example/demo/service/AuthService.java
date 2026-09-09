// package com.example.demo.service;

// import com.example.demo.dto.AuthRequestDto;
// import com.example.demo.dto.AuthResponseDto;
// import com.example.demo.dto.RegisterDto;
// import com.example.demo.entity.SystemUser;
// import com.example.demo.exception.ResourceNotFoundException;
// import com.example.demo.repository.SystemUserRepository;
// import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
// import org.springframework.stereotype.Service;

// @Service
// public class AuthService {

//     private final SystemUserRepository systemUserRepository;
//     private final JwtService jwtService;
//     private final BCryptPasswordEncoder passwordEncoder;

//     public AuthService(SystemUserRepository systemUserRepository,
//                        JwtService jwtService,
//                        BCryptPasswordEncoder passwordEncoder) {
//         this.systemUserRepository = systemUserRepository;
//         this.jwtService = jwtService;
//         this.passwordEncoder = passwordEncoder;
//     }

//     public AuthResponseDto authenticate(AuthRequestDto dto) {

//         SystemUser user = systemUserRepository.findByUsername(dto.getUsername())
//                 .orElseThrow(() -> new ResourceNotFoundException("User not found"));

//         if (!passwordEncoder.matches(dto.getPassword(), user.getPassword())) {
//             throw new RuntimeException("Invalid username or password");
//         }

//         String token = jwtService.generateToken(
//                 user.getUsername(),
//                 user.getRole().name()
//         );

//         return new AuthResponseDto(
//                 token,
//                 user.getUsername(),
//                 user.getRole()
//         );
//     }

//     public String register(RegisterDto dto) {

//         if (systemUserRepository.findByUsername(dto.getUsername()).isPresent()) {
//             throw new RuntimeException("Username already exists");
//         }

//         SystemUser user = new SystemUser();

//         user.setUsername(dto.getUsername());
//         user.setPassword(passwordEncoder.encode(dto.getPassword()));
//         user.setEmail(dto.getEmail());
//         user.setRole(dto.getRole());
//         user.setActive(true);

//         systemUserRepository.save(user);

//         return "User registered successfully";
//     }
// }
package com.example.demo.service;

import com.example.demo.dto.AuthRequestDto;
import com.example.demo.dto.AuthResponseDto;
import com.example.demo.dto.RegisterDto;
import com.example.demo.entity.SystemUser;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.SystemUserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class AuthService {

    private final SystemUserRepository systemUserRepository;
    private final JwtService jwtService;
    private final BCryptPasswordEncoder passwordEncoder;

    public AuthService(
            SystemUserRepository systemUserRepository,
            JwtService jwtService,
            BCryptPasswordEncoder passwordEncoder) {

        this.systemUserRepository = systemUserRepository;
        this.jwtService = jwtService;
        this.passwordEncoder = passwordEncoder;
    }

    public AuthResponseDto authenticate(AuthRequestDto dto) {

        SystemUser user =
                systemUserRepository
                        .findByUsername(dto.getUsername())
                        .orElseThrow(
                                () -> new ResourceNotFoundException(
                                        "Invalid username or password"
                                )
                        );

        /*
         * Do not allow deactivated users to log in.
         */
        if (!user.isActive()) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "User access has been revoked"
            );
        }

        /*
         * Verify the supplied password against
         * the BCrypt password hash stored in the database.
         */
        if (!passwordEncoder.matches(
                dto.getPassword(),
                user.getPassword())) {

            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Invalid username or password"
            );
        }

        String token =
                jwtService.generateToken(
                        user.getUsername(),
                        user.getRole().name()
                );

        return new AuthResponseDto(
                token,
                user.getUsername(),
                user.getRole()
        );
    }

    public String register(RegisterDto dto) {

        if (dto.getUsername() == null ||
                dto.getUsername().isBlank()) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Username is required"
            );
        }

        if (dto.getPassword() == null ||
                dto.getPassword().isBlank()) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Password is required"
            );
        }

        if (dto.getEmail() == null ||
                dto.getEmail().isBlank()) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Email is required"
            );
        }

        if (dto.getRole() == null) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Role is required"
            );
        }

        if (systemUserRepository
                .findByUsername(dto.getUsername().trim())
                .isPresent()) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Username already exists"
            );
        }

        /*
         * Password requirements:
         *
         * - Minimum 8 characters
         * - At least one alphabet
         * - At least one number
         * - At least one symbol
         */
        if (!isStrongPassword(dto.getPassword())) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Password must contain at least 8 characters, " +
                    "one alphabet, one number, and one symbol."
            );
        }

        SystemUser user = new SystemUser();

        user.setUsername(dto.getUsername().trim());

        /*
         * NEVER store the raw password.
         * Store only the BCrypt hash.
         */
        user.setPassword(
                passwordEncoder.encode(dto.getPassword())
        );

        user.setEmail(dto.getEmail().trim());

        user.setRole(dto.getRole());

        user.setActive(true);

        systemUserRepository.save(user);

        return "User registered successfully";
    }

    private boolean isStrongPassword(String password) {

        if (password == null ||
                password.length() < 8) {

            return false;
        }

        boolean hasAlphabet =
                password.matches(".*[A-Za-z].*");

        boolean hasNumber =
                password.matches(".*[0-9].*");

        boolean hasSymbol =
                password.matches(".*[^A-Za-z0-9].*");

        return hasAlphabet &&
                hasNumber &&
                hasSymbol;
    }
}