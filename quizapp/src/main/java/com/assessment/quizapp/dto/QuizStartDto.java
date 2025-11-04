package com.assessment.quizapp.dto;

import java.util.List;

public class QuizStartDto {
    private Long quizAttemptId;
    private Integer timerDurationMinutes;
    private List<QuestionDto> questions;

    public QuizStartDto() {
    }

    public Long getQuizAttemptId() {
        return quizAttemptId;
    }

    public void setQuizAttemptId(Long quizAttemptId) {
        this.quizAttemptId = quizAttemptId;
    }

    public Integer getTimerDurationMinutes() {
        return timerDurationMinutes;
    }

    public void setTimerDurationMinutes(Integer timerDurationMinutes) {
        this.timerDurationMinutes = timerDurationMinutes;
    }

    public List<QuestionDto> getQuestions() {
        return questions;
    }

    public void setQuestions(List<QuestionDto> questions) {
        this.questions = questions;
    }
}

