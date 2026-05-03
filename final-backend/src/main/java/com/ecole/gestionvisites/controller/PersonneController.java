package com.ecole.gestionvisites.controller;

import com.ecole.gestionvisites.dto.response.PersonneResponse;
import com.ecole.gestionvisites.entity.enums.Role;
import com.ecole.gestionvisites.service.PersonneService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/personnes")
@CrossOrigin(origins = "*", maxAge = 3600)
public class PersonneController {

    @Autowired
    private PersonneService personneService;

    @GetMapping
    public ResponseEntity<List<PersonneResponse>> getAll(@RequestParam(required = false) Role role) {
        return ResponseEntity.ok(personneService.getActives(role));
    }
}
