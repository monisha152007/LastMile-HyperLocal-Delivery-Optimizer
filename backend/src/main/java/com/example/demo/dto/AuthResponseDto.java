package com.example.demo.dto;

import com.example.demo.entity.UserRole;

public class AuthResponseDto {

    private String token;
    private String username;
    private UserRole role;

    public AuthResponseDto() {
    }

    public AuthResponseDto(String token, String username, UserRole role) {
        this.token = token;
        this.username = username;
        this.role = role;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public UserRole getRole() {
        return role;
    }

    public void setRole(UserRole role) {
        this.role = role;
    }
}