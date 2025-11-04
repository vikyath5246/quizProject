import React, { useState, useEffect } from 'react';
import api from '../utils/api';

function TimerSettings() {
  const [duration, setDuration] = useState(5);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchTimer();
  }, []);

  const fetchTimer = async () => {
    try {
      const response = await api.get('/admin/getTimer');
      setDuration(response.data.durationInMinutes);
    } catch (err) {
      console.error('Error fetching timer:', err);
    }
  };

  const handleSetTimer = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      await api.post('/admin/setTimer', { durationInMinutes: duration });
      setMessage('Timer updated successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to update timer');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <h5>Timer Settings</h5>
      </div>
      <div className="card-body">
        <form onSubmit={handleSetTimer}>
          <div className="mb-3">
            <label className="form-label">Duration (minutes)</label>
            <input
              type="number"
              className="form-control"
              min="1"
              value={duration}
              onChange={(e) => setDuration(parseInt(e.target.value))}
              required
            />
          </div>
          {message && (
            <div className={`alert ${message.includes('success') ? 'alert-success' : 'alert-danger'}`}>
              {message}
            </div>
          )}
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Saving...' : 'Set Timer'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default TimerSettings;

