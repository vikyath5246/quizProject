package com.assessment.quizapp.dto;

import java.util.Map;

public class QuizSubmissionDto {
    private Long quizAttemptId;
    private Map<Long, Integer> answers; // questionId -> selectedOption (1-4)

    public QuizSubmissionDto() {
    }

    public Long getQuizAttemptId() {
        return quizAttemptId;
    }

    public void setQuizAttemptId(Long quizAttemptId) {
        this.quizAttemptId = quizAttemptId;
    }

    public Map<Long, Integer> getAnswers() {
        return answers;
    }

    public void setAnswers(Map<Long, Integer> answers) {
        this.answers = answers;
    }
}

