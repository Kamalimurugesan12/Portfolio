package com.example.backendportfolio.service;

import java.util.Arrays;
import java.util.List;

import org.springframework.stereotype.Service;

import com.example.backendportfolio.model.Skills;

@Service
public class SkillService {
      public List<Skills> getSkills(){
        Skills cpp=new Skills(
            "C++",
            Arrays.asList("DSA","Problem Solving","OOP")
        );
        Skills python=new Skills(
            "Pyhton",Arrays.asList("Prolem Solving","AI Basic Algorithms")
        );
        Skills java=new Skills(
            "Java",Arrays.asList("Backend Springboot","Problem Solving","OOP")
        );
        Skills sql=new Skills(
            "SQL",Arrays.asList("Database operations")
        );
        Skills frontend=new Skills(
            "HTML,CSS,JS,React",Arrays.asList("Used to develop frontend interactively")
        );
        return  Arrays.asList(cpp,python,java,sql,frontend);
      }   
}
