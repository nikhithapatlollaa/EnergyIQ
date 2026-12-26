package com.energycrisis.backend.service;

import com.energycrisis.backend.dto.EnergyAnalyticsDTO;
import com.energycrisis.backend.entity.EnergyRecord;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Comparator;

@Service
public class EnergyAnalyticsService {

    private final EnergyRecordService recordService;

    public EnergyAnalyticsService(EnergyRecordService recordService) {
        this.recordService = recordService;
    }

    public EnergyAnalyticsDTO analyzeEnergy(Long id) {

        EnergyRecord record = recordService.getRecordById(id);

        double production = record.getEnergyProduction();
        double consumption = record.getEnergyConsumption();
        double renewable = record.getRenewableEnergy();

        // Calculate energy deficit and surplus
        double deficit = Math.max(0, consumption - production);
        double surplus = Math.max(0, production - consumption);

        // Calculate deficit percentage
        double deficitPercentage = consumption > 0
                ? (deficit / consumption) * 100
                : 0;

        // Calculate renewable energy percentage
        double renewablePercentage = production > 0
                ? (renewable / production) * 100
                : 0;

        // Identify crisis risk
        String riskLevel = calculateRisk(deficitPercentage);

        // Generate recommendation
        String recommendation = generateRecommendation(riskLevel);

        return new EnergyAnalyticsDTO(
                record.getId(),
                record.getRegion(),
                production,
                consumption,
                renewable,
                deficit,
                surplus,
                round(deficitPercentage),
                round(renewablePercentage),
                riskLevel,
                recommendation
        );
    }

    private String calculateRisk(double percentage) {

        if (percentage >= 25) {
            return "CRITICAL";
        } else if (percentage >= 15) {
            return "HIGH";
        } else if (percentage >= 5) {
            return "MEDIUM";
        } else if (percentage > 0) {
            return "LOW";
        } else {
            return "NORMAL";
        }
    }

    private String generateRecommendation(String riskLevel) {

        switch (riskLevel) {

            case "CRITICAL":
                return "Evaluate emergency energy supply options "
                        + "and demand reduction measures.";

            case "HIGH":
                return "Increase available energy supply and "
                        + "reduce non-essential consumption.";

            case "MEDIUM":
                return "Optimize energy distribution and "
                        + "encourage energy conservation.";

            case "LOW":
                return "Monitor energy demand and improve efficiency.";

            default:
                return "Maintain stable energy supply and "
                        + "explore renewable energy opportunities.";
        }
    }

    private double round(double value) {
        return Math.round(value * 100.0) / 100.0;
    }
    public List<EnergyAnalyticsDTO> analyzeAllRecords() {

    return recordService.getAllRecords()
            .stream()
            .map(record -> analyzeEnergy(record.getId()))
            .toList();
    }
    public List<EnergyAnalyticsDTO> getCrisisAlerts() {
        return analyzeLatestRecords()
            .stream()
            .filter(record ->
                    record.riskLevel().equals("HIGH") ||
                    record.riskLevel().equals("CRITICAL"))
            .sorted(Comparator.comparingDouble(
                    EnergyAnalyticsDTO::deficitPercentage)
                    .reversed())
            .toList();
    }
    public List<EnergyAnalyticsDTO> analyzeLatestRecords() {
        return recordService.getLatestRecords()
            .stream()
            .map(record -> analyzeEnergy(record.getId()))
            .toList();
    }
    
}