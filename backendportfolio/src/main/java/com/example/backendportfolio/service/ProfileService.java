package com.example.backendportfolio.service;

import com.example.backendportfolio.model.Profile;
import org.springframework.stereotype.Service;

@Service
public class ProfileService {

    public Profile getProfile() {
        return new Profile(
            "Kamali Murugesan",
            "Computer Science Engineering | Web Developer|Problem Solver"
        );
    }
}
