package com.ecole.gestionvisites.controller;

import com.ecole.gestionvisites.dto.request.LoginRequest;
import com.ecole.gestionvisites.dto.response.JwtResponse;
import com.ecole.gestionvisites.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*", maxAge = 3600)
public class AuthController {

    @Autowired
    private AuthService authService;

    /**
     * POST /api/auth/login
     * Body: { "email": "admin@ecole.fr", "motDePasse": "admin123" }
     */
    @PostMapping("/login")
    public ResponseEntity<JwtResponse> login(@Valid @RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }
}
