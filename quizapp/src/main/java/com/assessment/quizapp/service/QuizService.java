package com.assessment.quizapp.service;

import com.assessment.quizapp.dto.*;
import com.assessment.quizapp.model.*;
import com.assessment.quizapp.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class QuizService {

    @Autowired
    private QuizAttemptRepository quizAttemptRepository;

    @Autowired
    private QuestionRepository questionRepository;

    @Autowired
    private QuizAnswerRepository quizAnswerRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private TimerSettingsRepository timerSettingsRepository;

    public QuizStartDto startQuiz(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Get all questions
        List<Question> questions = questionRepository.findAll();
        if (questions.isEmpty()) {
            throw new RuntimeException("No questions available");
        }

        // Get timer duration
        Integer timerDuration = timerSettingsRepository.findByIsActiveTrue()
                .map(TimerSettings::getDurationInMinutes)
                .orElse(5); // Default 5 minutes

        // Create quiz attempt
        QuizAttempt attempt = new QuizAttempt();
        attempt.setUser(user);
        attempt.setStartTime(LocalDateTime.now());
        attempt = quizAttemptRepository.save(attempt);

        // Convert questions to DTOs (without correct answer for user)
        List<QuestionDto> questionDtos = questions.stream()
                .map(q -> {
                    QuestionDto dto = new QuestionDto();
                    dto.setId(q.getId());
                    dto.setQuestionText(q.getQuestionText());
                    dto.setOption1(q.getOption1());
                    dto.setOption2(q.getOption2());
                    dto.setOption3(q.getOption3());
                    dto.setOption4(q.getOption4());
                    // Don't include correctAnswer for user
                    return dto;
                })
                .collect(Collectors.toList());

        QuizStartDto startDto = new QuizStartDto();
        startDto.setQuizAttemptId(attempt.getId());
        startDto.setTimerDurationMinutes(timerDuration);
        startDto.setQuestions(questionDtos);

        return startDto;
    }

    @Transactional
    public QuizResultDto submitQuiz(Long userId, QuizSubmissionDto submissionDto) {
        QuizAttempt attempt = quizAttemptRepository.findById(submissionDto.getQuizAttemptId())
                .orElseThrow(() -> new RuntimeException("Quiz attempt not found"));

        if (!attempt.getUser().getId().equals(userId)) {
            throw new RuntimeException("Unauthorized");
        }

        if (attempt.getSubmittedAt() != null) {
            throw new RuntimeException("Quiz already submitted");
        }

        // Get all questions
        List<Question> allQuestions = questionRepository.findAll();
        Map<Long, Question> questionMap = allQuestions.stream()
                .collect(Collectors.toMap(Question::getId, q -> q));

        // Calculate score and save answers
        int score = 0;
        List<QuizResultDto.QuestionResultDto> questionResults = new ArrayList<>();

        for (Question question : allQuestions) {
            Integer selectedOption = submissionDto.getAnswers().get(question.getId());
            boolean isCorrect = selectedOption != null && selectedOption.equals(question.getCorrectAnswer());

            if (isCorrect) {
                score++;
            }

            // Save answer
            QuizAnswer answer = new QuizAnswer();
            answer.setQuizAttempt(attempt);
            answer.setQuestion(question);
            answer.setSelectedOption(selectedOption);
            answer.setIsCorrect(isCorrect);
            quizAnswerRepository.save(answer);

            // Create result DTO
            QuizResultDto.QuestionResultDto resultDto = new QuizResultDto.QuestionResultDto();
            resultDto.setQuestionId(question.getId());
            resultDto.setQuestionText(question.getQuestionText());
            resultDto.setOption1(question.getOption1());
            resultDto.setOption2(question.getOption2());
            resultDto.setOption3(question.getOption3());
            resultDto.setOption4(question.getOption4());
            resultDto.setCorrectAnswer(question.getCorrectAnswer());
            resultDto.setSelectedOption(selectedOption);
            resultDto.setIsCorrect(isCorrect);
            questionResults.add(resultDto);
        }

        // Update attempt
        attempt.setScore(score);
        attempt.setSubmittedAt(LocalDateTime.now());
        attempt.setEndTime(LocalDateTime.now());
        quizAttemptRepository.save(attempt);

        // Create result DTO
        QuizResultDto result = new QuizResultDto();
        result.setQuizAttemptId(attempt.getId());
        result.setScore(score);
        result.setTotalQuestions(allQuestions.size());
        result.setQuestionResults(questionResults);

        return result;
    }

    public List<ScoreDto> getScores(Long userId) {
        List<QuizAttempt> attempts = quizAttemptRepository.findByUserIdOrderBySubmittedAtDesc(userId);

        return attempts.stream()
                .filter(attempt -> attempt.getSubmittedAt() != null)
                .map(attempt -> {
                    ScoreDto dto = new ScoreDto();
                    dto.setQuizAttemptId(attempt.getId());
                    dto.setScore(attempt.getScore());
                    dto.setSubmittedAt(attempt.getSubmittedAt());
                    dto.setStartTime(attempt.getStartTime());
                    
                    // Count total questions
                    long totalQuestions = quizAnswerRepository.findByQuizAttemptId(attempt.getId()).size();
                    dto.setTotalQuestions((int) totalQuestions);
                    
                    return dto;
                })
                .collect(Collectors.toList());
    }
}

