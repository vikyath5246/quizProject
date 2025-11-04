import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { clearUserData } from '../utils/auth';
import QuestionList from '../components/QuestionList';
import QuestionForm from '../components/QuestionForm';
import TimerSettings from '../components/TimerSettings';
import ProctoringView from '../components/ProctoringView';

function AdminDashboard() {
  const [questions, setQuestions] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [activeTab, setActiveTab] = useState('questions');
  const navigate = useNavigate();

  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {
    try {
      const response = await api.get('/questions');
      setQuestions(response.data);
    } catch (err) {
      console.error('Error fetching questions:', err);
    }
  };

  const handleAddQuestion = () => {
    setEditingQuestion(null);
    setShowForm(true);
  };

  const handleEditQuestion = (question) => {
    setEditingQuestion(question);
    setShowForm(true);
  };

  const handleSaveQuestion = async (formData) => {
    try {
      if (editingQuestion) {
        await api.put(`/questions/${editingQuestion.id}`, formData);
      } else {
        await api.post('/questions', formData);
      }
      setShowForm(false);
      setEditingQuestion(null);
      fetchQuestions();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save question');
    }
  };

  const handleDeleteQuestion = async (id) => {
    if (window.confirm('Are you sure you want to delete this question?')) {
      try {
        await api.delete(`/questions/${id}`);
        fetchQuestions();
      } catch (err) {
        alert(err.response?.data?.message || 'Failed to delete question');
      }
    }
  };

  const handleLogout = () => {
    clearUserData();
    navigate('/');
  };

  return (
    <div className="container-fluid mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Admin Dashboard</h2>
        <button className="btn btn-outline-danger" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'questions' ? 'active' : ''}`}
            onClick={() => setActiveTab('questions')}
          >
            Questions
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'timer' ? 'active' : ''}`}
            onClick={() => setActiveTab('timer')}
          >
            Timer Settings
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'proctoring' ? 'active' : ''}`}
            onClick={() => setActiveTab('proctoring')}
          >
            Proctoring
          </button>
        </li>
      </ul>

      {activeTab === 'questions' && (
        <div>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4>Questions Management</h4>
            <button className="btn btn-primary" onClick={handleAddQuestion}>
              Add Question
            </button>
          </div>

          {showForm ? (
            <div className="card mb-4">
              <div className="card-body">
                <QuestionForm
                  question={editingQuestion}
                  onSave={handleSaveQuestion}
                  onCancel={() => {
                    setShowForm(false);
                    setEditingQuestion(null);
                  }}
                />
              </div>
            </div>
          ) : null}

          <QuestionList
            questions={questions}
            onEdit={handleEditQuestion}
            onDelete={handleDeleteQuestion}
          />
        </div>
      )}

      {activeTab === 'timer' && (
        <div className="row">
          <div className="col-md-6">
            <TimerSettings />
          </div>
        </div>
      )}

      {activeTab === 'proctoring' && (
        <div>
          <ProctoringView />
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;

