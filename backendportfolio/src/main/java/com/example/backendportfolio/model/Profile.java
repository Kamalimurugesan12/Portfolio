package com.example.backendportfolio.model;

public class Profile {
    private String name;
    private String work;

    public Profile() {}

    public Profile(String name, String work) {
        this.name = name;
        this.work = work;
    }

    public String getName() {
        return name;
    }

    public String getWork() {
        return work;
    }
}
