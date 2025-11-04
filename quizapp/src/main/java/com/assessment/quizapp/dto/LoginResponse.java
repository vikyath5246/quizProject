package com.assessment.quizapp.dto;

import com.assessment.quizapp.model.User;

public class LoginResponse {
    private String message;
    private String role;
    private Long userId;
    private String username;
    private String token; // Simple token for now (can be enhanced with JWT later)

    public LoginResponse() {
    }

    public LoginResponse(String message, User.Role role, Long userId, String username, String token) {
        this.message = message;
        this.role = role.name();
        this.userId = userId;
        this.username = username;
        this.token = token;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }
}

