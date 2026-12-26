package com.energycrisis.backend.service;

import com.energycrisis.backend.dto.WeatherDTO;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

import java.util.Map;
import java.util.Locale;

@Service
public class WeatherService {

    private final RestClient restClient = RestClient.create();

    private final Map<String, double[]> coordinates = Map.of(
            "hyderabad", new double[]{17.3850, 78.4867},
            "delhi", new double[]{28.6139, 77.2090},
            "mumbai", new double[]{19.0760, 72.8777},
            "bengaluru", new double[]{12.9716, 77.5946},
            "chennai", new double[]{13.0827, 80.2707}
    );

    public WeatherDTO getWeather(String region) {

        double[] location = coordinates.get(
                region.trim().toLowerCase(Locale.ROOT));

        if (location == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Unsupported region");
        }

        String url = "https://api.open-meteo.com/v1/forecast"
                + "?latitude=" + location[0]
                + "&longitude=" + location[1]
                + "&current=temperature_2m,relative_humidity_2m,"
                + "wind_speed_10m,weather_code"
                + "&timezone=Asia/Kolkata";

        try {
            Map<?, ?> response = restClient.get()
                    .uri(url)
                    .retrieve()
                    .body(Map.class);

            if (response == null ||
                    !(response.get("current") instanceof Map<?, ?> current)) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_GATEWAY,
                        "Weather data unavailable");
            }

            double temperature =
                    ((Number) current.get("temperature_2m")).doubleValue();

            double humidity =
                    ((Number) current.get("relative_humidity_2m")).doubleValue();

            double windSpeed =
                    ((Number) current.get("wind_speed_10m")).doubleValue();

            int weatherCode =
                    ((Number) current.get("weather_code")).intValue();

            String time = (String) current.get("time");

            return new WeatherDTO(
                    region,
                    temperature,
                    humidity,
                    windSpeed,
                    weatherCode,
                    getWeatherCondition(weatherCode),
                    time
            );

        } catch (RestClientException ex) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_GATEWAY,
                    "Unable to fetch weather data");
        }
    }

    private String getWeatherCondition(int code) {

        if (code == 0) return "Clear Sky";
        if (code == 1) return "Mainly Clear";
        if (code == 2) return "Partly Cloudy";
        if (code == 3) return "Overcast";
        if (code == 45 || code == 48) return "Fog";
        if (code >= 51 && code <= 57) return "Drizzle";
        if (code >= 61 && code <= 67) return "Rain";
        if (code >= 71 && code <= 77) return "Snow";
        if (code >= 80 && code <= 82) return "Rain Showers";
        if (code == 85 || code == 86) return "Snow Showers";
        if (code >= 95 && code <= 99) return "Thunderstorm";

        return "Unknown";
    }
}