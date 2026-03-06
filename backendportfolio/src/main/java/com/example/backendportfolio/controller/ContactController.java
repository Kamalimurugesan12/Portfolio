package com.example.backendportfolio.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.backendportfolio.model.Contact;
import com.example.backendportfolio.service.ContactService;

@RestController
@CrossOrigin(origins = "*")
public class ContactController {
    @Autowired
    private ContactService service;
    @GetMapping("/contact")
    public Contact getcontact(){
         return service.getContact();
    }
}
