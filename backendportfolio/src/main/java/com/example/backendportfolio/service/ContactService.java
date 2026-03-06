package com.example.backendportfolio.service;

import java.util.Arrays;

import org.springframework.stereotype.Service;

import com.example.backendportfolio.model.Contact;

@Service
public class ContactService {
    public Contact getContact(){
        return new Contact(Arrays.asList("kamalimurugesan1204@gmail.com","8610256725","https://www.linkedin.com/in/kamali-murugesan-1b294b32b/","https://github.com/Kamalimurugesan12"),"I'm excited to connect with professionals, explore new opportunities, and contribute to innovative \n"+"projects. Whether it's internships, collaborations, or learning opportunities, I'm always eager to grow and\n"+" make a positive impact in the tech industry.");
    }
}
