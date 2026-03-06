package com.example.backendportfolio.model;



public class Experiance {
    private String hackathon;
    private String lookingForward;
    public Experiance(){}
    public Experiance(String hackathon, String lookingForward) {
        this.hackathon = hackathon;
        this.lookingForward = lookingForward;
    }
    public String getHackathon() {
        return hackathon;
    }
    public String getLookingForward() {
        return lookingForward;
    }
    

}
