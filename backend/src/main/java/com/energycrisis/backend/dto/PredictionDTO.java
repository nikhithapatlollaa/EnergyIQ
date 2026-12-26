package com.energycrisis.backend.dto;

public record PredictionDTO(
        String region,
        String predictionDate,
        double temperature,
        double humidity,
        double windSpeed,
        double predictedDemand,
        String unit,
        String model
) {
}