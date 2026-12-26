package com.energycrisis.backend.dto;

public record WeatherDTO(
        String region,
        double temperature,
        double humidity,
        double windSpeed,
        int weatherCode,
        String weatherCondition,
        String time
) {
}