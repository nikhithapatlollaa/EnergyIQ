package com.energycrisis.backend.dto;

public record EnergyAnalyticsDTO(
        Long id,
        String region,
        double energyProduction,
        double energyConsumption,
        double renewableEnergy,
        double energyDeficit,
        double energySurplus,
        double deficitPercentage,
        double renewablePercentage,
        String riskLevel,
        String recommendation
) {
}