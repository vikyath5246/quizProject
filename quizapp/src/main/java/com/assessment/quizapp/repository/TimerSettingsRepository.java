package com.assessment.quizapp.repository;

import com.assessment.quizapp.model.TimerSettings;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface TimerSettingsRepository extends JpaRepository<TimerSettings, Long> {
    Optional<TimerSettings> findByIsActiveTrue();
}

