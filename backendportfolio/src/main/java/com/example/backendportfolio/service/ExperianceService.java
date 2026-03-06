package com.example.backendportfolio.service;

import org.springframework.stereotype.Service;

import com.example.backendportfolio.model.Experiance;

@Service
public class ExperianceService {
    
    public Experiance getExperiance(){
        return new Experiance("Actively performing coding practice on LeetCode to strengthen problem-solving skills, \nlogical thinking, and coding consistency. Completed multiple online certification \ncourses from Coursera, Infosys Springboard, and NPTEL, demonstrating\n continuous learning and application of technical concepts \nbeyond the academic curriculum.\n","Actively seeking internship opportunities and working on \nexciting projects to expand my skills and contribute to \nmeaningful solutions in the tech industry.\n");
    }
}
