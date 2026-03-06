package com.example.backendportfolio.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.backendportfolio.model.Skills;

import com.example.backendportfolio.service.SkillService;

@RestController
@CrossOrigin(origins = "*")
public class SkillController {
    @Autowired
    private SkillService service;
  
    @GetMapping("/skills")
    public List<Skills> getSkills(){
        return service.getSkills();
    }
}
