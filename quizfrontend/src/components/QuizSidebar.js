import React from 'react';
import Webcam from 'react-webcam';
import { getUserData } from '../utils/auth';

function QuizSidebar({ questions, currentQuestionIndex, answers, onQuestionClick, onSubmit, resultsMode = false, webcamRef }) {
  const userData = getUserData();

  const getQuestionStatus = (index) => {
    const questionId = questions[index].id;
    
    if (resultsMode) {
      // Results mode: show correct (green), wrong (red), or not answered (yellow)
      const questionResult = answers[questionId];
      if (!questionResult) {
        return 'unanswered'; // yellow
      }
      if (questionResult.isCorrect) {
        return 'correct'; // green
      }
      return 'wrong'; // red
    } else {
      // Quiz mode: show answered (green) or unanswered (yellow)
      if (answers[questionId] !== undefined) {
        return 'answered'; // green
      }
      return 'unanswered'; // yellow
    }
  };

  return (
    <div className="card" style={{ position: 'sticky', top: '20px' }}>
      <div className="card-body">
        <h5 className="card-title">{resultsMode ? 'Results' : 'Question Navigation'}</h5>
        <div className="d-flex flex-wrap gap-2 mb-3">
          {questions.map((question, index) => {
            const status = getQuestionStatus(index);
            const isCurrent = index === currentQuestionIndex;
            
            let buttonClass = 'btn btn-sm';
            if (isCurrent) {
              buttonClass += ' btn-primary';
            } else if (resultsMode) {
              if (status === 'correct') {
                buttonClass += ' btn-success';
              } else if (status === 'wrong') {
                buttonClass += ' btn-danger';
              } else {
                buttonClass += ' btn-warning';
              }
            } else {
              if (status === 'answered') {
                buttonClass += ' btn-success';
              } else {
                buttonClass += ' btn-warning';
              }
            }
            
            return (
              <button
                key={question.id}
                className={buttonClass}
                onClick={() => onQuestionClick(index)}
                style={{ minWidth: '40px' }}
                title={
                  resultsMode
                    ? status === 'correct'
                      ? 'Correct'
                      : status === 'wrong'
                      ? 'Wrong'
                      : 'Not answered'
                    : status === 'answered'
                    ? 'Answered'
                    : 'Not answered'
                }
              >
                {index + 1}
              </button>
            );
          })}
        </div>
        {!resultsMode && onSubmit && (
          <button className="btn btn-primary w-100 mb-3" onClick={onSubmit}>
            Submit Quiz
          </button>
        )}
        {!resultsMode && (
          <div className="mt-3">
            <h6>Proctoring Camera</h6>
            <Webcam
              ref={webcamRef}
              audio={false}
              width="100%"
              height="auto"
              screenshotFormat="image/jpeg"
              videoConstraints={{
                width: 640,
                height: 480,
                facingMode: 'user'
              }}
            />
            <small className="text-muted">Camera feed is being monitored</small>
          </div>
        )}
      </div>
    </div>
  );
}

export default QuizSidebar;

