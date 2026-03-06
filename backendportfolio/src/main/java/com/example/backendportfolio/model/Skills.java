package com.example.backendportfolio.model;

import java.util.List;

public class Skills {
    private String languages;
    private List<String>specification;
    public Skills(){}
    public Skills(String languages, List<String> specification) {
        this.languages = languages;
        this.specification = specification;
    }
    public String getLanguages() {
        return languages;
    }
    public List<String> getSpecification() {
        return specification;
    }
    
}
