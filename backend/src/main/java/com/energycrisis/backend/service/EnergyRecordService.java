package com.energycrisis.backend.service;

import com.energycrisis.backend.entity.EnergyRecord;
import com.energycrisis.backend.repository.EnergyRecordRepository;
import org.springframework.stereotype.Service;
import com.energycrisis.backend.exception.RecordNotFoundException;

import java.util.List;
import java.time.LocalDate;

@Service
public class EnergyRecordService {

    private final EnergyRecordRepository repository;

    public EnergyRecordService(EnergyRecordRepository repository) {
        this.repository = repository;
    }

    // Create a new energy record
    public EnergyRecord addRecord(EnergyRecord record) {
        record.setId(null);
        return repository.save(record);
    }

    // Get all energy records
    public List<EnergyRecord> getAllRecords() {
        return repository.findAll();
    }

    // Get an energy record by ID
    public EnergyRecord getRecordById(Long id) {
    return repository.findById(id)
            .orElseThrow(() -> new RecordNotFoundException(
                    "Energy record not found with ID: " + id));
}

    // Update an existing energy record
    public EnergyRecord updateRecord(Long id, EnergyRecord record) {

        EnergyRecord existing = getRecordById(id);

        existing.setRegion(record.getRegion());
        existing.setEnergyProduction(record.getEnergyProduction());
        existing.setEnergyConsumption(record.getEnergyConsumption());
        existing.setRenewableEnergy(record.getRenewableEnergy());
        existing.setRecordDate(record.getRecordDate());

        return repository.save(existing);
    }

    // Delete an energy record
    public void deleteRecord(Long id) {
        EnergyRecord record = getRecordById(id);
        repository.delete(record);
    }
    public List<EnergyRecord> searchByRegion(String region) {
    System.out.println("Searching for region: " + region);

    return repository.findByRegionIgnoreCase(region);
    }
    public List<EnergyRecord> filterByDate(
        LocalDate startDate, LocalDate endDate) {

    return repository.findByRecordDateBetween(startDate, endDate);
    }
    public List<EnergyRecord> getHistoricalTrends(String region) {
    return repository
            .findByRegionIgnoreCaseOrderByRecordDateAsc(region);
    }
    public List<EnergyRecord> getLatestRecords() {
        return repository.findLatestRecordsByRegion();
    }
}