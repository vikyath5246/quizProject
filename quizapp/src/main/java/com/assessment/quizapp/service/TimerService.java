package com.assessment.quizapp.service;

import com.assessment.quizapp.model.TimerSettings;
import com.assessment.quizapp.repository.TimerSettingsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TimerService {

    @Autowired
    private TimerSettingsRepository timerSettingsRepository;

    public TimerSettings setTimer(Integer durationInMinutes) {
        // Deactivate all existing timers
        List<TimerSettings> activeTimers = timerSettingsRepository.findAll().stream()
                .filter(TimerSettings::getIsActive)
                .toList();
        
        for (TimerSettings timer : activeTimers) {
            timer.setIsActive(false);
            timerSettingsRepository.save(timer);
        }

        // Create new active timer
        TimerSettings newTimer = new TimerSettings();
        newTimer.setDurationInMinutes(durationInMinutes);
        newTimer.setIsActive(true);
        
        return timerSettingsRepository.save(newTimer);
    }

    public TimerSettings getActiveTimer() {
        return timerSettingsRepository.findByIsActiveTrue()
                .orElseGet(() -> {
                    // If no active timer, create default one
                    TimerSettings defaultTimer = new TimerSettings();
                    defaultTimer.setDurationInMinutes(5);
                    defaultTimer.setIsActive(true);
                    return timerSettingsRepository.save(defaultTimer);
                });
    }
}

