package com.example.backendportfolio.service;

import java.util.Arrays;

import org.springframework.stereotype.Service;

import com.example.backendportfolio.model.Project;

@Service
public class ProjectService {
    
    public Project getProject(){
        return new Project("A comprehensive front-end website showcasing Tanjore as a \npremier tourist destination. The website features detailed \ninformation about local attractions, available services, and \nincludes an interactive hotel booking system to enhance the \nvisitor experience.\n",Arrays.asList("HTML,CSS,Web Design"));
    }
}
