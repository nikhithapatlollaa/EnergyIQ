package com.energycrisis.backend.service;

import com.energycrisis.backend.dto.DashboardSummaryDTO;
import com.energycrisis.backend.dto.EnergyAnalyticsDTO;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DashboardService {

    private final EnergyAnalyticsService analyticsService;

    public DashboardService(EnergyAnalyticsService analyticsService) {
        this.analyticsService = analyticsService;
    }

    public DashboardSummaryDTO getDashboardSummary() {

        List<EnergyAnalyticsDTO> records =
                analyticsService.analyzeLatestRecords();

        double totalProduction = 0;
        double totalConsumption = 0;
        double totalRenewableEnergy = 0;
        double totalDeficit = 0;
        double totalSurplus = 0;

        long normal = 0;
        long low = 0;
        long medium = 0;
        long high = 0;
        long critical = 0;

        for (EnergyAnalyticsDTO record : records) {

            totalProduction += record.energyProduction();
            totalConsumption += record.energyConsumption();
            totalRenewableEnergy += record.renewableEnergy();
            totalDeficit += record.energyDeficit();
            totalSurplus += record.energySurplus();

            switch (record.riskLevel()) {
                case "NORMAL":
                    normal++;
                    break;
                case "LOW":
                    low++;
                    break;
                case "MEDIUM":
                    medium++;
                    break;
                case "HIGH":
                    high++;
                    break;
                case "CRITICAL":
                    critical++;
                    break;
            }
        }

        double netEnergyDeficit =
                Math.max(0, totalConsumption - totalProduction);

        double overallDeficitPercentage = totalConsumption > 0
                ? (netEnergyDeficit / totalConsumption) * 100
                : 0;

        double renewablePercentage = totalProduction > 0
                ? (totalRenewableEnergy / totalProduction) * 100
                : 0;

        long totalRegions = records.stream()
                .map(EnergyAnalyticsDTO::region)
                .distinct()
                .count();

        long regionsAtRisk = low + medium + high + critical;

        return new DashboardSummaryDTO(
                records.size(),
                totalRegions,
                totalProduction,
                totalConsumption,
                totalRenewableEnergy,
                totalDeficit,
                totalSurplus,
                netEnergyDeficit,
                round(overallDeficitPercentage),
                round(renewablePercentage),
                normal,
                low,
                medium,
                high,
                critical,
                regionsAtRisk
        );
    }

    private double round(double value) {
        return Math.round(value * 100.0) / 100.0;
    }
}