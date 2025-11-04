import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import QuizSidebar from '../components/QuizSidebar';

function QuizResults() {
  const [results, setResults] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const storedResults = localStorage.getItem('quizResults');
    if (!storedResults) {
      navigate('/user/dashboard');
      return;
    }

    const resultsData = JSON.parse(storedResults);
    setResults(resultsData);
  }, [navigate]);

  const handleQuestionClick = (index) => {
    setCurrentQuestionIndex(index);
  };

  const handleBackToDashboard = () => {
    localStorage.removeItem('quizResults');
    navigate('/user/dashboard');
  };

  if (!results) {
    return <div>Loading...</div>;
  }

  const currentQuestion = results.questionResults[currentQuestionIndex];
  
  // Create a map for QuizSidebar to check correct/wrong status
  const questionResultsMap = {};
  results.questionResults.forEach((qr) => {
    questionResultsMap[qr.questionId] = {
      isCorrect: qr.isCorrect,
      selectedOption: qr.selectedOption,
    };
  });

  return (
    <div className="container-fluid mt-4">
      <div className="row">
        <div className="col-md-9">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2>Quiz Results</h2>
            <button className="btn btn-primary" onClick={handleBackToDashboard}>
              Back to Dashboard
            </button>
          </div>

          <div className="card mb-4">
            <div className="card-body text-center">
              <h3 className="card-title">
                Your Score: {results.score} / {results.totalQuestions}
              </h3>
              <p className="card-text">
                Percentage: {((results.score / results.totalQuestions) * 100).toFixed(1)}%
              </p>
            </div>
          </div>

          <div className="card">
            <div className="card-body">
              <h5 className="card-title">
                Question {currentQuestionIndex + 1} of {results.questionResults.length}
              </h5>
              <p className="card-text">{currentQuestion.questionText}</p>
              <div className="list-group">
                {[1, 2, 3, 4].map((optionNum) => {
                  const optionKey = `option${optionNum}`;
                  const optionText = currentQuestion[optionKey];
                  const isSelected = currentQuestion.selectedOption === optionNum;
                  const isCorrect = currentQuestion.correctAnswer === optionNum;
                  const wasSelected = currentQuestion.selectedOption === optionNum;

                  let className = 'list-group-item';
                  if (isCorrect) {
                    className += ' list-group-item-success';
                  } else if (wasSelected && !isCorrect) {
                    className += ' list-group-item-danger';
                  }

                  return (
                    <div key={optionNum} className={className}>
                      <div className="d-flex align-items-center">
                        <input
                          type="radio"
                          name={`question-${currentQuestion.questionId}`}
                          checked={isSelected}
                          disabled
                          className="me-2"
                        />
                        <span>
                          {optionNum}. {optionText}
                          {isCorrect && <span className="badge bg-success ms-2">Correct Answer</span>}
                          {wasSelected && !isCorrect && <span className="badge bg-danger ms-2">Your Answer</span>}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
              {currentQuestion.selectedOption === null && (
                <div className="alert alert-warning mt-3">
                  You did not answer this question.
                </div>
              )}
            </div>
          </div>

          <div className="d-flex justify-content-between mt-4">
            <button
              className="btn btn-secondary"
              onClick={() => setCurrentQuestionIndex(currentQuestionIndex - 1)}
              disabled={currentQuestionIndex === 0}
            >
              Previous
            </button>
            {currentQuestionIndex === results.questionResults.length - 1 ? (
              <button className="btn btn-primary" onClick={handleBackToDashboard}>
                Back to Dashboard
              </button>
            ) : (
              <button
                className="btn btn-primary"
                onClick={() => setCurrentQuestionIndex(currentQuestionIndex + 1)}
              >
                Next
              </button>
            )}
          </div>
        </div>

        <div className="col-md-3">
          <QuizSidebar
            questions={results.questionResults.map((qr) => ({
              id: qr.questionId,
              questionText: qr.questionText,
            }))}
            currentQuestionIndex={currentQuestionIndex}
            answers={questionResultsMap}
            onQuestionClick={handleQuestionClick}
            resultsMode={true}
          />
        </div>
      </div>
    </div>
  );
}

export default QuizResults;
