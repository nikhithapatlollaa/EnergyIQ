package com.energycrisis.backend.repository;

import com.energycrisis.backend.entity.EnergyRecord;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.time.LocalDate;
import org.springframework.data.jpa.repository.Query;

public interface EnergyRecordRepository
        extends JpaRepository<EnergyRecord, Long> {

    List<EnergyRecord> findByRegionIgnoreCase(String region);

    List<EnergyRecord> findByRecordDateBetween(
            LocalDate startDate, LocalDate endDate);
    List<EnergyRecord> findByRegionIgnoreCaseOrderByRecordDateAsc(
        String region);
        @Query(value = """
                SELECT DISTINCT ON (LOWER(region)) *
                FROM energy_records
                ORDER BY LOWER(region), record_date DESC, id DESC
                """, nativeQuery = true)
                List<EnergyRecord> findLatestRecordsByRegion();
}