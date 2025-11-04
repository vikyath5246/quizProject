package com.assessment.quizapp.controller;

import com.assessment.quizapp.model.TimerSettings;
import com.assessment.quizapp.service.TimerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:3000")
public class AdminController {

    @Autowired
    private TimerService timerService;

    @PostMapping("/setTimer")
    public ResponseEntity<?> setTimer(@RequestBody Map<String, Integer> request) {
        try {
            Integer durationInMinutes = request.get("durationInMinutes");
            if (durationInMinutes == null || durationInMinutes <= 0) {
                return ResponseEntity.badRequest()
                        .body(new ErrorResponse("Invalid duration. Must be greater than 0."));
            }

            TimerSettings timer = timerService.setTimer(durationInMinutes);
            return ResponseEntity.ok(timer);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(new ErrorResponse(e.getMessage()));
        }
    }

    @GetMapping("/getTimer")
    public ResponseEntity<TimerSettings> getTimer() {
        TimerSettings timer = timerService.getActiveTimer();
        return ResponseEntity.ok(timer);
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

