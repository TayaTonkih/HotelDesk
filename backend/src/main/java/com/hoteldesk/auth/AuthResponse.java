package com.hoteldesk.auth;

public record AuthResponse(
    Integer userId,
    String fullName,
    String login,
    String role,
    String token
) {
}

