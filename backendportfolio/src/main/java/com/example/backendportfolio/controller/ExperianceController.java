package com.example.backendportfolio.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.backendportfolio.model.Experiance;
import com.example.backendportfolio.service.ExperianceService;

@RestController
@CrossOrigin(origins = "*")
public class ExperianceController {
     @Autowired
     private ExperianceService service;
     
     @GetMapping("/experiance")
     public Experiance getexperiance(){
        return service.getExperiance();
     }
}
