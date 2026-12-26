package com.energycrisis.backend.dto;

public record DashboardSummaryDTO(
        long totalRecords,
        long totalRegions,
        double totalProduction,
        double totalConsumption,
        double totalRenewableEnergy,
        double totalDeficit,
        double totalSurplus,
        double netEnergyDeficit,
        double overallDeficitPercentage,
        double renewablePercentage,
        long normalRegions,
        long lowRiskRegions,
        long mediumRiskRegions,
        long highRiskRegions,
        long criticalRiskRegions,
        long regionsAtRisk
) {
}