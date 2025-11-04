import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { clearUserData } from '../utils/auth';
import ScoreHistory from '../components/ScoreHistory';

function UserDashboard() {
  const [scores, setScores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('instructions');
  const navigate = useNavigate();

  useEffect(() => {
    fetchScores();
  }, []);

  const fetchScores = async () => {
    try {
      const response = await api.get('/quiz/viewScores');
      setScores(response.data);
    } catch (err) {
      console.error('Error fetching scores:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStartQuiz = async () => {
    try {
      const response = await api.post('/quiz/startquiz');
      localStorage.setItem('currentQuiz', JSON.stringify(response.data));
      navigate('/user/quiz');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to start quiz');
    }
  };

  const handleLogout = () => {
    clearUserData();
    navigate('/');
  };

  return (
    <div className="container-fluid mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>User Dashboard</h2>
        <button className="btn btn-outline-danger" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'instructions' ? 'active' : ''}`}
            onClick={() => setActiveTab('instructions')}
          >
            Instructions
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'scores' ? 'active' : ''}`}
            onClick={() => setActiveTab('scores')}
          >
            Past Scores
          </button>
        </li>
      </ul>

      {activeTab === 'instructions' && (
        <div className="card">
          <div className="card-body">
            <h4 className="card-title">Quiz Instructions</h4>
            <ul>
              <li>Read each question carefully before answering.</li>
              <li>You can navigate between questions using Previous and Next buttons.</li>
              <li>Use the sidebar to jump to any question directly.</li>
              <li>You can see which questions you've answered (green) and which are unanswered (yellow).</li>
              <li>The quiz has a timer. If time runs out, the quiz will be auto-submitted.</li>
              <li>Once you submit, you cannot retake the quiz.</li>
              <li>Switching tabs during the quiz will be recorded for proctoring purposes.</li>
            </ul>
            <button className="btn btn-primary btn-lg mt-3" onClick={handleStartQuiz}>
              Start Quiz
            </button>
          </div>
        </div>
      )}

      {activeTab === 'scores' && (
        <div className="card">
          <div className="card-body">
            <h4 className="card-title">Past Quiz Scores</h4>
            {loading ? (
              <p>Loading scores...</p>
            ) : (
              <ScoreHistory scores={scores} />
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default UserDashboard;

