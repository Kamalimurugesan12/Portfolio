package com.example.backendportfolio.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.backendportfolio.model.Project;
import com.example.backendportfolio.service.ProjectService;

@RestController
@CrossOrigin(origins = "*")
public class ProjectController {
    @Autowired
    private ProjectService service;
    @GetMapping("/project")
    public Project getproject(){
        return service.getProject();
    }
}
