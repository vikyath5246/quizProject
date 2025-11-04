package com.assessment.quizapp.service;

import com.assessment.quizapp.dto.QuestionDto;
import com.assessment.quizapp.model.Question;
import com.assessment.quizapp.model.User;
import com.assessment.quizapp.repository.QuestionRepository;
import com.assessment.quizapp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class QuestionService {

    @Autowired
    private QuestionRepository questionRepository;

    @Autowired
    private UserRepository userRepository;

    public List<QuestionDto> getAllQuestions() {
        return questionRepository.findAll().stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    public QuestionDto getQuestionById(Long id) {
        Question question = questionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Question not found"));
        return convertToDto(question);
    }

    public QuestionDto createQuestion(QuestionDto dto, Long adminId) {
        User admin = userRepository.findById(adminId)
                .orElseThrow(() -> new RuntimeException("Admin not found"));

        if (admin.getRole() != User.Role.ADMIN) {
            throw new RuntimeException("Only admins can create questions");
        }

        Question question = new Question();
        question.setQuestionText(dto.getQuestionText());
        question.setOption1(dto.getOption1());
        question.setOption2(dto.getOption2());
        question.setOption3(dto.getOption3());
        question.setOption4(dto.getOption4());
        question.setCorrectAnswer(dto.getCorrectAnswer());
        question.setCreatedBy(admin);

        Question saved = questionRepository.save(question);
        return convertToDto(saved);
    }

    public QuestionDto updateQuestion(Long id, QuestionDto dto, Long adminId) {
        Question question = questionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Question not found"));

        User admin = userRepository.findById(adminId)
                .orElseThrow(() -> new RuntimeException("Admin not found"));

        if (admin.getRole() != User.Role.ADMIN) {
            throw new RuntimeException("Only admins can update questions");
        }

        question.setQuestionText(dto.getQuestionText());
        question.setOption1(dto.getOption1());
        question.setOption2(dto.getOption2());
        question.setOption3(dto.getOption3());
        question.setOption4(dto.getOption4());
        question.setCorrectAnswer(dto.getCorrectAnswer());

        Question saved = questionRepository.save(question);
        return convertToDto(saved);
    }

    public void deleteQuestion(Long id, Long adminId) {
        Question question = questionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Question not found"));

        User admin = userRepository.findById(adminId)
                .orElseThrow(() -> new RuntimeException("Admin not found"));

        if (admin.getRole() != User.Role.ADMIN) {
            throw new RuntimeException("Only admins can delete questions");
        }

        questionRepository.delete(question);
    }

    private QuestionDto convertToDto(Question question) {
        QuestionDto dto = new QuestionDto();
        dto.setId(question.getId());
        dto.setQuestionText(question.getQuestionText());
        dto.setOption1(question.getOption1());
        dto.setOption2(question.getOption2());
        dto.setOption3(question.getOption3());
        dto.setOption4(question.getOption4());
        dto.setCorrectAnswer(question.getCorrectAnswer());
        dto.setCreatedById(question.getCreatedBy().getId());
        dto.setCreatedByUsername(question.getCreatedBy().getUsername());
        return dto;
    }
}

