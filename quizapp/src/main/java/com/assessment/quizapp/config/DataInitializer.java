package com.assessment.quizapp.config;

import com.assessment.quizapp.model.TimerSettings;
import com.assessment.quizapp.model.User;
import com.assessment.quizapp.repository.TimerSettingsRepository;
import com.assessment.quizapp.repository.UserRepository;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private TimerSettingsRepository timerSettingsRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @PostConstruct
    public void init() {
        initializeAdminUser();
        initializeTimerSettings();
    }

    private void initializeAdminUser() {
        if (!userRepository.existsByUsername("admin")) {
            User admin = new User();
            admin.setUsername("admin");
            admin.setPassword(passwordEncoder.encode("admin"));
            admin.setEmail("admin@quiz.com");
            admin.setRole(User.Role.ADMIN);
            userRepository.save(admin);
            System.out.println("Default admin user created: username=admin, password=admin");
        }
    }

    private void initializeTimerSettings() {
        if (timerSettingsRepository.findByIsActiveTrue().isEmpty()) {
            TimerSettings timer = new TimerSettings();
            timer.setDurationInMinutes(5);
            timer.setIsActive(true);
            timerSettingsRepository.save(timer);
            System.out.println("Default timer settings created: 5 minutes");
        }
    }
}

