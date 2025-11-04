import React from 'react';

function QuestionCard({ question, selectedOption, onOptionChange }) {
  return (
    <div className="card">
      <div className="card-body">
        <h5 className="card-title">Question {question.id}</h5>
        <p className="card-text">{question.questionText}</p>
        <div className="list-group">
          {[1, 2, 3, 4].map((optionNum) => {
            const optionKey = `option${optionNum}`;
            const optionText = question[optionKey];
            const isSelected = selectedOption === optionNum;

            return (
              <label
                key={optionNum}
                className={`list-group-item list-group-item-action ${
                  isSelected ? 'active' : ''
                }`}
                style={{ cursor: 'pointer' }}
              >
                <input
                  type="radio"
                  name={`question-${question.id}`}
                  value={optionNum}
                  checked={isSelected}
                  onChange={() => onOptionChange(optionNum)}
                  className="me-2"
                />
                {optionNum}. {optionText}
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default QuestionCard;

