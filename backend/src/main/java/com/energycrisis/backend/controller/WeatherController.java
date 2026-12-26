package com.energycrisis.backend.controller;

import com.energycrisis.backend.dto.WeatherDTO;
import com.energycrisis.backend.service.WeatherService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/weather")
public class WeatherController {

    private final WeatherService weatherService;

    public WeatherController(WeatherService weatherService) {
        this.weatherService = weatherService;
    }

    @GetMapping
    public WeatherDTO getWeather(@RequestParam String region) {
        return weatherService.getWeather(region);
    }
}