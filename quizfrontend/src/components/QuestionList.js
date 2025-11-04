import React from 'react';

function QuestionList({ questions, onEdit, onDelete }) {
  return (
    <div className="table-responsive">
      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Question</th>
            <th>Options</th>
            <th>Correct Answer</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {questions.length === 0 ? (
            <tr>
              <td colSpan="5" className="text-center">No questions available</td>
            </tr>
          ) : (
            questions.map((question) => (
              <tr key={question.id}>
                <td>{question.id}</td>
                <td>{question.questionText}</td>
                <td>
                  <small>
                    1. {question.option1}<br />
                    2. {question.option2}<br />
                    3. {question.option3}<br />
                    4. {question.option4}
                  </small>
                </td>
                <td>Option {question.correctAnswer}</td>
                <td>
                  <button
                    className="btn btn-sm btn-primary me-2"
                    onClick={() => onEdit(question)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => onDelete(question.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default QuestionList;

