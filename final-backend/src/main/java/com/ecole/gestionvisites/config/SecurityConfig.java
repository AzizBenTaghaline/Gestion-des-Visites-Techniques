package com.ecole.gestionvisites.config;

import com.ecole.gestionvisites.security.JwtAuthFilter;
import com.ecole.gestionvisites.security.UserDetailsServiceImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.*;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity(prePostEnabled = true)
public class SecurityConfig {

    @Autowired
    private JwtAuthFilter jwtAuthFilter;

    @Autowired
    private UserDetailsServiceImpl userDetailsService;

    @Autowired
    private CorsConfig corsConfig;

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
                // ── CORS: use our CorsConfigurationSource bean ──────────────────
                .cors(cors -> cors.configurationSource(corsConfig.corsConfigurationSource()))
                // ── Disable CSRF (stateless JWT API) ────────────────────────────
                .csrf(csrf -> csrf.disable())
                // ── Stateless session ────────────────────────────────────────────
                .sessionManagement(sm -> sm
                        .sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                // ── Route permissions ────────────────────────────────────────────
                .authorizeHttpRequests(auth -> auth
                        // Public routes
                        .requestMatchers("/api/auth/**").permitAll()
                        .requestMatchers("/h2-console/**").permitAll()
                        // OPTIONS preflight must be allowed (CORS)
                        .requestMatchers(org.springframework.http.HttpMethod.OPTIONS, "/**").permitAll()
                        // Protected routes
                        .requestMatchers("/api/entreprises/**").hasAnyRole("ADMIN", "ENCADRANT")
                        .requestMatchers("/api/visites/**").hasAnyRole("ADMIN", "ENCADRANT", "ETUDIANT")
                        .requestMatchers("/api/activites/**").hasAnyRole("ADMIN", "ENCADRANT", "ETUDIANT")
                        .requestMatchers("/api/comptes-rendus/**").hasAnyRole("ADMIN", "ENCADRANT", "ETUDIANT")
                        .requestMatchers("/api/evaluations/**").hasAnyRole("ADMIN", "ENCADRANT", "ETUDIANT")
                        .requestMatchers("/api/notifications/**").hasAnyRole("ADMIN", "ENCADRANT", "ETUDIANT")
                        .requestMatchers("/api/personnes/**").hasAnyRole("ADMIN", "ENCADRANT")
                        .anyRequest().authenticated())
                // ── H2 console (dev only) ─────────────────────────────────────────
                .headers(h -> h.frameOptions(fo -> fo.disable()))
                // ── JWT filter ───────────────────────────────────────────────────
                .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationManager authenticationManager(
            AuthenticationConfiguration authConfig) throws Exception {
        return authConfig.getAuthenticationManager();
    }
}
