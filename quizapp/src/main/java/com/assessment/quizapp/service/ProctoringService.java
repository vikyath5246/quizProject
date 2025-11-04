package com.assessment.quizapp.service;

import com.assessment.quizapp.dto.TabSwitchEventDto;
import com.assessment.quizapp.model.QuizAttempt;
import com.assessment.quizapp.model.TabSwitchEvent;
import com.assessment.quizapp.model.User;
import com.assessment.quizapp.repository.QuizAttemptRepository;
import com.assessment.quizapp.repository.TabSwitchEventRepository;
import com.assessment.quizapp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ProctoringService {

    @Autowired
    private TabSwitchEventRepository tabSwitchEventRepository;

    @Autowired
    private QuizAttemptRepository quizAttemptRepository;

    @Autowired
    private UserRepository userRepository;

    public TabSwitchEvent saveTabSwitchEvent(Long quizAttemptId, Long userId, String screenshot) {
        QuizAttempt attempt = quizAttemptRepository.findById(quizAttemptId)
                .orElseThrow(() -> new RuntimeException("Quiz attempt not found"));

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        TabSwitchEvent event = new TabSwitchEvent();
        event.setQuizAttempt(attempt);
        event.setUser(user);
        event.setScreenshot(screenshot);
        event.setTimestamp(LocalDateTime.now());

        return tabSwitchEventRepository.save(event);
    }

    public List<TabSwitchEventDto> getAllTabSwitchEvents() {
        return tabSwitchEventRepository.findAllByOrderByTimestampDesc().stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    public List<TabSwitchEventDto> getTabSwitchEventsByAttempt(Long quizAttemptId) {
        return tabSwitchEventRepository.findByQuizAttemptIdOrderByTimestampDesc(quizAttemptId).stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    private TabSwitchEventDto convertToDto(TabSwitchEvent event) {
        TabSwitchEventDto dto = new TabSwitchEventDto();
        dto.setId(event.getId());
        dto.setUserId(event.getUser().getId());
        dto.setUsername(event.getUser().getUsername());
        dto.setQuizAttemptId(event.getQuizAttempt().getId());
        dto.setScreenshot(event.getScreenshot());
        dto.setTimestamp(event.getTimestamp());
        return dto;
    }
}

