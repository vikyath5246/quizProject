package com.assessment.quizapp.model;

import jakarta.persistence.*;

@Entity
@Table(name = "timer_settings")
public class TimerSettings {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Integer durationInMinutes = 5; // Default 5 minutes

    @Column(nullable = false)
    private Boolean isActive = true;

    // Constructors
    public TimerSettings() {
    }

    public TimerSettings(Integer durationInMinutes, Boolean isActive) {
        this.durationInMinutes = durationInMinutes;
        this.isActive = isActive;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Integer getDurationInMinutes() {
        return durationInMinutes;
    }

    public void setDurationInMinutes(Integer durationInMinutes) {
        this.durationInMinutes = durationInMinutes;
    }

    public Boolean getIsActive() {
        return isActive;
    }

    public void setIsActive(Boolean isActive) {
        this.isActive = isActive;
    }
}

