import React, { useState, useEffect } from 'react';

function QuestionForm({ question, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    questionText: '',
    option1: '',
    option2: '',
    option3: '',
    option4: '',
    correctAnswer: 1,
  });

  useEffect(() => {
    if (question) {
      setFormData({
        questionText: question.questionText || '',
        option1: question.option1 || '',
        option2: question.option2 || '',
        option3: question.option3 || '',
        option4: question.option4 || '',
        correctAnswer: question.correctAnswer || 1,
      });
    }
  }, [question]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label className="form-label">Question Text</label>
        <textarea
          className="form-control"
          rows="3"
          value={formData.questionText}
          onChange={(e) => setFormData({ ...formData, questionText: e.target.value })}
          required
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Option 1</label>
        <input
          type="text"
          className="form-control"
          value={formData.option1}
          onChange={(e) => setFormData({ ...formData, option1: e.target.value })}
          required
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Option 2</label>
        <input
          type="text"
          className="form-control"
          value={formData.option2}
          onChange={(e) => setFormData({ ...formData, option2: e.target.value })}
          required
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Option 3</label>
        <input
          type="text"
          className="form-control"
          value={formData.option3}
          onChange={(e) => setFormData({ ...formData, option3: e.target.value })}
          required
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Option 4</label>
        <input
          type="text"
          className="form-control"
          value={formData.option4}
          onChange={(e) => setFormData({ ...formData, option4: e.target.value })}
          required
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Correct Answer</label>
        <select
          className="form-select"
          value={formData.correctAnswer}
          onChange={(e) => setFormData({ ...formData, correctAnswer: parseInt(e.target.value) })}
          required
        >
          <option value={1}>Option 1</option>
          <option value={2}>Option 2</option>
          <option value={3}>Option 3</option>
          <option value={4}>Option 4</option>
        </select>
      </div>
      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-primary">
          {question ? 'Update' : 'Add'} Question
        </button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default QuestionForm;

