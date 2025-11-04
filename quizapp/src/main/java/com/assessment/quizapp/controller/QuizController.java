package com.assessment.quizapp.controller;

import com.assessment.quizapp.dto.QuizStartDto;
import com.assessment.quizapp.dto.QuizSubmissionDto;
import com.assessment.quizapp.dto.QuizResultDto;
import com.assessment.quizapp.dto.ScoreDto;
import com.assessment.quizapp.service.QuizService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/quiz")
@CrossOrigin(origins = "http://localhost:3000")
public class QuizController {

    @Autowired
    private QuizService quizService;

    @PostMapping("/startquiz")
    public ResponseEntity<?> startQuiz(@RequestHeader("X-User-Id") Long userId) {
        try {
            QuizStartDto startDto = quizService.startQuiz(userId);
            return ResponseEntity.ok(startDto);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(new ErrorResponse(e.getMessage()));
        }
    }

    @PostMapping("/submitquiz")
    public ResponseEntity<?> submitQuiz(
            @RequestBody QuizSubmissionDto submissionDto,
            @RequestHeader("X-User-Id") Long userId) {
        try {
            QuizResultDto result = quizService.submitQuiz(userId, submissionDto);
            return ResponseEntity.ok(result);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(new ErrorResponse(e.getMessage()));
        }
    }

    @GetMapping("/viewScores")
    public ResponseEntity<?> viewScores(@RequestHeader("X-User-Id") Long userId) {
        try {
            List<ScoreDto> scores = quizService.getScores(userId);
            return ResponseEntity.ok(scores);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ErrorResponse(e.getMessage()));
        }
    }

    private static class ErrorResponse {
        private String message;

        public ErrorResponse(String message) {
            this.message = message;
        }

        public String getMessage() {
            return message;
        }
    }
}

