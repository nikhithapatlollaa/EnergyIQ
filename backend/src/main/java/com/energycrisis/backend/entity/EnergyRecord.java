package com.energycrisis.backend.entity;

import jakarta.persistence.*;
import java.time.LocalDate;
import jakarta.validation.constraints.*;

@Entity
@Table(name = "energy_records")
public class EnergyRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @NotBlank(message = "Region is required")

    private String region;
    @PositiveOrZero(message = "Energy production cannot be negative")

    private double energyProduction;
    @PositiveOrZero(message = "Energy consumption cannot be negative")

    private double energyConsumption;
    @PositiveOrZero(message = "Renewable energy cannot be negative")

    private double renewableEnergy;
    @NotNull(message = "Record date is required")

    private LocalDate recordDate;

    public EnergyRecord() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getRegion() {
        return region;
    }

    public void setRegion(String region) {
        this.region = region;
    }

    public double getEnergyProduction() {
        return energyProduction;
    }

    public void setEnergyProduction(double energyProduction) {
        this.energyProduction = energyProduction;
    }

    public double getEnergyConsumption() {
        return energyConsumption;
    }

    public void setEnergyConsumption(double energyConsumption) {
        this.energyConsumption = energyConsumption;
    }

    public double getRenewableEnergy() {
        return renewableEnergy;
    }

    public void setRenewableEnergy(double renewableEnergy) {
        this.renewableEnergy = renewableEnergy;
    }

    public LocalDate getRecordDate() {
        return recordDate;
    }

    public void setRecordDate(LocalDate recordDate) {
        this.recordDate = recordDate;
    }
    @AssertTrue(message = "Renewable energy cannot exceed total energy production")
    @com.fasterxml.jackson.annotation.JsonIgnore
    public boolean isRenewableEnergyValid() {
        return renewableEnergy <= energyProduction;
}
}