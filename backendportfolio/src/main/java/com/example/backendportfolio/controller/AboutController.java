package com.example.backendportfolio.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.backendportfolio.model.About;
import com.example.backendportfolio.service.AboutService;

@RestController
@CrossOrigin(origins = "*")
public class AboutController {
    

    @Autowired 
    private AboutService service;

    @GetMapping("/aboutme")
    public About getabout(){
        return service.getAbout();
    }
}
