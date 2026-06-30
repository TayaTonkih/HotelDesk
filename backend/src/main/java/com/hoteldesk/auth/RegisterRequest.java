package com.hoteldesk.auth;

import jakarta.validation.constraints.NotBlank;

public class RegisterRequest {
    @NotBlank
    private String fullName;

    @NotBlank
    private String login;

    @NotBlank
    private String password;

    private String role = "Сотрудник ресепшена";

    public String getFullName() {
        return fullName;
    }

    public String getLogin() {
        return login;
    }

    public String getPassword() {
        return password;
    }

    public String getRole() {
        return role;
    }
}

