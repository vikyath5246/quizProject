package com.assessment.quizapp.controller;

import com.assessment.quizapp.dto.TabSwitchEventDto;
import com.assessment.quizapp.service.ProctoringService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/flagging")
@CrossOrigin(origins = "http://localhost:3000")
public class ProctoringController {

    @Autowired
    private ProctoringService proctoringService;

    @PostMapping
    public ResponseEntity<?> saveTabSwitchEvent(@RequestBody Map<String, Object> request) {
        try {
            Long quizAttemptId = Long.valueOf(request.get("quizAttemptId").toString());
            Long userId = Long.valueOf(request.get("userId").toString());
            String screenshot = (String) request.get("screenshot");

            proctoringService.saveTabSwitchEvent(quizAttemptId, userId, screenshot);
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(new ErrorResponse(e.getMessage()));
        }
    }

    @GetMapping
    public ResponseEntity<List<TabSwitchEventDto>> getAllTabSwitchEvents() {
        List<TabSwitchEventDto> events = proctoringService.getAllTabSwitchEvents();
        return ResponseEntity.ok(events);
    }

    @GetMapping("/{quizAttemptId}")
    public ResponseEntity<List<TabSwitchEventDto>> getTabSwitchEventsByAttempt(@PathVariable Long quizAttemptId) {
        List<TabSwitchEventDto> events = proctoringService.getTabSwitchEventsByAttempt(quizAttemptId);
        return ResponseEntity.ok(events);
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

