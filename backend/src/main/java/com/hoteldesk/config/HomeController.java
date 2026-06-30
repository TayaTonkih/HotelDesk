package com.hoteldesk.config;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HomeController {
    @GetMapping("/")
    public String home() {
        return "HotelDesk API is running. Open /swagger-ui.html for API documentation.";
    }

    @GetMapping("/api/health")
    public String health() {
        return "OK";
    }
}

