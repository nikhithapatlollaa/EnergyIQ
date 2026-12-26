package com.energycrisis.backend.controller;

import com.energycrisis.backend.dto.DashboardSummaryDTO;
import com.energycrisis.backend.service.DashboardService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final DashboardService service;

    public DashboardController(DashboardService service) {
        this.service = service;
    }

    @GetMapping("/summary")
    public DashboardSummaryDTO getDashboardSummary() {
        return service.getDashboardSummary();
    }
}