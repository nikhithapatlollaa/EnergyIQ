package com.energycrisis.backend.controller;

import com.energycrisis.backend.dto.EnergyAnalyticsDTO;
import com.energycrisis.backend.service.EnergyAnalyticsService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/analytics")
public class EnergyAnalyticsController {

    private final EnergyAnalyticsService service;

    public EnergyAnalyticsController(EnergyAnalyticsService service) {
        this.service = service;
    }

    @GetMapping("/{id}")
    public EnergyAnalyticsDTO analyzeEnergy(@PathVariable Long id) {
        return service.analyzeEnergy(id);
    }
    @GetMapping
    public List<EnergyAnalyticsDTO> analyzeAllRecords() {
        return service.analyzeAllRecords();
    }
    @GetMapping("/alerts")
    public List<EnergyAnalyticsDTO> getCrisisAlerts() {
        return service.getCrisisAlerts();
    }
    @GetMapping("/latest")
    public List<EnergyAnalyticsDTO> getLatestAnalytics() {
        return service.analyzeLatestRecords();
    }
}