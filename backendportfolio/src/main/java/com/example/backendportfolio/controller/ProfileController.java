package com.example.backendportfolio.controller;

import com.example.backendportfolio.model.Profile;
import com.example.backendportfolio.service.ProfileService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(origins = "*")
public class ProfileController {

    @Autowired
    private ProfileService service;

    @GetMapping("/profile")
    public Profile getProfile() {
        return service.getProfile();
    }
}
