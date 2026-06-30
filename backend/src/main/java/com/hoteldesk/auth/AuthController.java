package com.hoteldesk.auth;

import jakarta.validation.Valid;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final UserAccountRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthController(
        UserAccountRepository userRepository,
        RoleRepository roleRepository,
        PasswordEncoder passwordEncoder
    ) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @PostMapping("/register")
    public AuthResponse register(@Valid @RequestBody RegisterRequest request) {
        if (userRepository.existsByLogin(request.getLogin())) {
            throw new IllegalArgumentException("Пользователь с таким логином уже существует");
        }

        var role = roleRepository.findByName(request.getRole())
            .orElseGet(() -> {
                var newRole = new Role();
                newRole.setName(request.getRole());
                return roleRepository.save(newRole);
            });

        var user = new UserAccount();
        user.setFullName(request.getFullName());
        user.setLogin(request.getLogin());
        user.setRole(role);
        user.setPasswordHash(passwordEncoder.encode(request.getPassword()));
        var saved = userRepository.save(user);

        return toResponse(saved);
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest request) {
        var user = userRepository.findByLogin(request.getLogin())
            .orElseThrow(() -> new IllegalArgumentException("Неверный логин или пароль"));

        if (!Boolean.TRUE.equals(user.getActive()) || !passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
            throw new IllegalArgumentException("Неверный логин или пароль");
        }

        return toResponse(user);
    }

    private AuthResponse toResponse(UserAccount user) {
        return new AuthResponse(
            user.getId(),
            user.getFullName(),
            user.getLogin(),
            user.getRole().getName(),
            UUID.randomUUID().toString()
        );
    }
}

