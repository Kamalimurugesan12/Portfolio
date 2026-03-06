package com.example.backendportfolio.model;

import java.util.List;

public class Project {
    private String name;
    private List<String>tech;
    public Project(){

    }
    public Project(String name,List<String>tech) {
        this.name = name;
        this.tech=tech;
    }
    public String getName() {
        return name;
    }
    public List<String> getTech() {
        return tech;
    }
    
    
}
