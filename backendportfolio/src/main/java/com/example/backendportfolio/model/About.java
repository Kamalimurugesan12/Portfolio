package com.example.backendportfolio.model;



public class About {
    private String education;
    private String interest;
    private String beyondcoding;

    public About(){}

    public About(String education, String interest, String beyondcoding) {
        this.education = education;
        this.interest = interest;
        this.beyondcoding = beyondcoding;
    }

    public String getEducation() {
        return education;
    }

    public String getInterest() {
        return interest;
    }

    public String getBeyondcoding() {
        return beyondcoding;
    }
    
    
}
