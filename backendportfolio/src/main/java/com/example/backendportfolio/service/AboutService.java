package com.example.backendportfolio.service;

import org.springframework.stereotype.Service;

import com.example.backendportfolio.model.About;

@Service
public class AboutService {

    public About getAbout(){
        return new About(
            "I completed my schooling at Vivekananda Vidyalaya Matric Hr Sec School, achieving 94.6% in 10th grade and 95.3% in 12th grade. Currently, I'm pursuing my B.E. in Computer Science Engineering at Sri Krishna College of Engineering and Technology (2024-2028).",
            "I'm passionate about web development and front-end technologies. I also enjoy exploring the basics of machine learning and continuously expanding my knowledge in computer science.",
            "Painting and creative arts\nReading stories and literature\nPlaying badminton"
        );
    }
}
