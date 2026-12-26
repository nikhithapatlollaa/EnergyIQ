package com.energycrisis.backend.service;

import com.energycrisis.backend.dto.PredictionDTO;
import com.energycrisis.backend.dto.WeatherDTO;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

import java.time.LocalDate;
import java.time.ZoneId;
import java.util.HashMap;
import java.util.Map;
import java.util.Locale;

@Service
public class PredictionService {

    private final WeatherService weatherService;

    private final RestClient restClient =
            RestClient.create();

    public PredictionService(
            WeatherService weatherService) {

        this.weatherService = weatherService;
    }

    public PredictionDTO predictDemand(String region) {

        // Fetch current weather
        WeatherDTO weather =
                weatherService.getWeather(region);

        String city = region.trim()
                .toLowerCase(Locale.ROOT);

        city = city.substring(0, 1).toUpperCase()
                + city.substring(1);

        String predictionDate = LocalDate.now(
                ZoneId.of("Asia/Kolkata")
        ).toString();

        // Prepare request for FastAPI
        Map<String, Object> request = new HashMap<>();

        request.put("region", city);
        request.put("temperature", weather.temperature());
        request.put("humidity", weather.humidity());
        request.put("wind_speed", weather.windSpeed());
        request.put("prediction_date", predictionDate);

        try {

            // Call Python ML microservice
            Map response = restClient.post()
                    .uri("http://127.0.0.1:8000/predict")
                    .body(request)
                    .retrieve()
                    .body(Map.class);

            if (response == null ||
                    !(response.get("predicted_demand")
                    instanceof Number)) {

                throw new ResponseStatusException(
                        HttpStatus.BAD_GATEWAY,
                        "Invalid prediction response"
                );
            }

            double predictedDemand =
                    ((Number) response.get(
                            "predicted_demand")).doubleValue();

            return new PredictionDTO(
                    city,
                    predictionDate,
                    weather.temperature(),
                    weather.humidity(),
                    weather.windSpeed(),
                    predictedDemand,
                    (String) response.get("unit"),
                    (String) response.get("model")
            );

        } catch (RestClientException e) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_GATEWAY,
                    "ML prediction service is unavailable"
            );
        }
    }
}