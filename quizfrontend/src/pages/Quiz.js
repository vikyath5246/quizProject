import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { getUserData } from '../utils/auth';
import Timer from '../components/Timer';
import QuizSidebar from '../components/QuizSidebar';
import QuestionCard from '../components/QuestionCard';

function Quiz() {
  const [quizData, setQuizData] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const userData = getUserData();
  const webcamRef = useRef(null);

  useEffect(() => {
    const storedQuiz = localStorage.getItem('currentQuiz');
    if (!storedQuiz) {
      navigate('/user/dashboard');
      return;
    }

    const quiz = JSON.parse(storedQuiz);
    setQuizData(quiz);
  }, [navigate]);

  const captureCameraSnapshot = React.useCallback(async () => {
    try {
      if (!webcamRef.current || !quizData || !userData) {
        return;
      }

      // Capture screenshot from webcam
      const imageSrc = webcamRef.current.getScreenshot();
      
      if (!imageSrc) {
        console.warn('Could not capture webcam snapshot - camera may not be ready');
        return;
      }

      // Remove data URL prefix (data:image/jpeg;base64,)
      const base64Screenshot = imageSrc.split(',')[1];

      // Send to backend
      await api.post('/flagging', {
        quizAttemptId: quizData.quizAttemptId,
        userId: userData.userId,
        screenshot: base64Screenshot,
      });
    } catch (err) {
      console.error('Error capturing camera snapshot:', err);
    }
  }, [quizData, userData]);

  useEffect(() => {
    if (!quizData) return;

    // Capture only one snapshot per quiz attempt after camera initializes (10 seconds)
    // This gives time for camera to be ready and user to be in position
    const snapshotTimeout = setTimeout(() => {
      captureCameraSnapshot();
    }, 10000); // Capture once after 10 seconds

    return () => {
      clearTimeout(snapshotTimeout);
    };
  }, [quizData, captureCameraSnapshot]);

  const handleOptionChange = (optionNum) => {
    if (!quizData) return;
    const questionId = quizData.questions[currentQuestionIndex].id;
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionNum,
    }));
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < quizData.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handleQuestionClick = (index) => {
    setCurrentQuestionIndex(index);
  };

  const handleSubmit = async () => {
    if (window.confirm('Are you sure you want to submit the quiz?')) {
      await submitQuiz();
    }
  };

  const handleTimeUp = async () => {
    // Set submitting state immediately to show loading
    if (!submitting && quizData) {
      await submitQuiz(true);
    }
  };

  const submitQuiz = async (isAutoSubmit = false) => {
    if (submitting || !quizData) return;
    setSubmitting(true);

    try {
      // Convert answers object keys to numbers (questionId should be Long/number)
      const formattedAnswers = {};
      Object.keys(answers).forEach(key => {
        formattedAnswers[Number(key)] = answers[key];
      });

      const submissionData = {
        quizAttemptId: quizData.quizAttemptId,
        answers: formattedAnswers,
      };

      const response = await api.post('/quiz/submitquiz', submissionData);
      localStorage.setItem('quizResults', JSON.stringify(response.data));
      localStorage.removeItem('currentQuiz');
      navigate('/user/quiz-results');
    } catch (err) {
      console.error('Error submitting quiz:', err);
      alert(err.response?.data?.message || 'Failed to submit quiz');
      setSubmitting(false);
    }
  };

  if (!quizData) {
    return (
      <div className="container-fluid mt-5">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Loading quiz...</p>
        </div>
      </div>
    );
  }

  if (submitting) {
    return (
      <div className="container-fluid mt-5">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
            <span className="visually-hidden">Submitting...</span>
          </div>
          <h3 className="mt-3">Submitting Quiz...</h3>
          <p className="text-muted">Please wait while we process your answers.</p>
        </div>
      </div>
    );
  }

  const currentQuestion = quizData.questions[currentQuestionIndex];
  const selectedOption = answers[currentQuestion.id];

  return (
    <div className="container-fluid mt-4">
      <div className="row">
        <div className="col-md-9">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h3>Quiz</h3>
            <Timer
              durationMinutes={quizData.timerDurationMinutes}
              onTimeUp={handleTimeUp}
            />
          </div>

          <QuestionCard
            question={currentQuestion}
            selectedOption={selectedOption}
            onOptionChange={handleOptionChange}
          />

          <div className="d-flex justify-content-between mt-4">
            <button
              className="btn btn-secondary"
              onClick={handlePrevious}
              disabled={currentQuestionIndex === 0}
            >
              Previous
            </button>
            {currentQuestionIndex === quizData.questions.length - 1 ? (
              <button
                className="btn btn-success"
                onClick={handleSubmit}
                disabled={submitting}
              >
                {submitting ? 'Submitting...' : 'Submit Quiz'}
              </button>
            ) : (
              <button className="btn btn-primary" onClick={handleNext}>
                Next
              </button>
            )}
          </div>
        </div>

        <div className="col-md-3">
          <QuizSidebar
            questions={quizData.questions}
            currentQuestionIndex={currentQuestionIndex}
            answers={answers}
            onQuestionClick={handleQuestionClick}
            onSubmit={handleSubmit}
            webcamRef={webcamRef}
          />
        </div>
      </div>
    </div>
  );
}

export default Quiz;

