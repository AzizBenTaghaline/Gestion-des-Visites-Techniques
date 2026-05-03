package com.ecole.gestionvisites.service;

import com.ecole.gestionvisites.dto.request.LoginRequest;
import com.ecole.gestionvisites.dto.response.JwtResponse;
import com.ecole.gestionvisites.entity.Utilisateur;
import com.ecole.gestionvisites.repository.UtilisateurRepository;
import com.ecole.gestionvisites.security.JwtUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtUtils jwtUtils;

    @Autowired
    private UtilisateurRepository utilisateurRepository;

    public JwtResponse login(LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getMotDePasse()
                )
        );

        String jwt = jwtUtils.generateJwtToken(authentication);
        UserDetails userDetails = (UserDetails) authentication.getPrincipal();

        Utilisateur user = utilisateurRepository
                .findByEmail(userDetails.getUsername())
                .orElseThrow();

        return new JwtResponse(jwt, user.getId(), user.getEmail(), user.getRole().name());
    }
}
