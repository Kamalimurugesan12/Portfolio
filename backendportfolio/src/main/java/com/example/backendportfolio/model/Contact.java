package com.example.backendportfolio.model;

import java.util.List;

public class Contact {
    private List<String>contact;
    private String more;
    public Contact(){}
    
    public Contact(List<String> contact, String more) {
        this.contact = contact;
        this.more = more;
    }

    public List<String> getContact() {
        return contact;
    }
    public String getMore() {
        return more;
    }
    
}
