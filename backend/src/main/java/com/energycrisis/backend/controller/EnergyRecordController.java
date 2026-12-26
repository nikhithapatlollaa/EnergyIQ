package com.energycrisis.backend.controller;

import com.energycrisis.backend.entity.EnergyRecord;
import com.energycrisis.backend.service.EnergyRecordService;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;

import java.util.List;
import jakarta.validation.Valid;
import java.time.LocalDate;
import org.springframework.format.annotation.DateTimeFormat;

@RestController
@RequestMapping("/api/energy")
public class EnergyRecordController {

    private final EnergyRecordService service;

    public EnergyRecordController(EnergyRecordService service) {
        this.service = service;
    }

    // Create a new energy record
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public EnergyRecord addRecord(@Valid @RequestBody EnergyRecord record) {
        return service.addRecord(record);
}

    // Get all energy records
    @GetMapping
    public List<EnergyRecord> getAllRecords() {
        return service.getAllRecords();
    }

    // Get an energy record by ID
    @GetMapping("/{id}")
    public EnergyRecord getRecordById(@PathVariable Long id) {
        return service.getRecordById(id);
    }

    // Update an energy record
    @PutMapping("/{id}")
    public EnergyRecord updateRecord(
        @PathVariable Long id,
        @Valid @RequestBody EnergyRecord record) {

        return service.updateRecord(id, record);
    }
    

    // Delete an energy record
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteRecord(@PathVariable Long id) {
        service.deleteRecord(id);
    }
    @GetMapping("/search")
    public List<EnergyRecord> searchByRegion(
        @RequestParam String region) {
            return service.searchByRegion(region);
    }
    @GetMapping("/filter")
    public List<EnergyRecord> filterByDate(
        @RequestParam
        @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
        LocalDate startDate,

        @RequestParam
        @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
        LocalDate endDate) {
            return service.filterByDate(startDate, endDate);
    }
    @GetMapping("/history")
    public List<EnergyRecord> getHistoricalTrends(
        @RequestParam String region) {
            return service.getHistoricalTrends(region);
    }
}