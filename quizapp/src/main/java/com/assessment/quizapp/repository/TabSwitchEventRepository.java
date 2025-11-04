package com.assessment.quizapp.repository;

import com.assessment.quizapp.model.TabSwitchEvent;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TabSwitchEventRepository extends JpaRepository<TabSwitchEvent, Long> {
    List<TabSwitchEvent> findByQuizAttemptIdOrderByTimestampDesc(Long quizAttemptId);
    List<TabSwitchEvent> findAllByOrderByTimestampDesc();
}

