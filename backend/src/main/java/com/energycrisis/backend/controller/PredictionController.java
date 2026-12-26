package com.energycrisis.backend.controller;

import com.energycrisis.backend.dto.PredictionDTO;
import com.energycrisis.backend.service.PredictionService;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/prediction")
public class PredictionController {

    private final PredictionService predictionService;

    public PredictionController(
            PredictionService predictionService) {

        this.predictionService = predictionService;
    }

    @GetMapping
    public PredictionDTO predictDemand(
            @RequestParam String region) {

        return predictionService.predictDemand(region);
    }
}