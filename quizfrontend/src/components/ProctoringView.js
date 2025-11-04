import React, { useState, useEffect } from 'react';
import api from '../utils/api';

function ProctoringView() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await api.get('/flagging');
      // Ensure response.data is an array
      if (Array.isArray(response.data)) {
        setEvents(response.data);
      } else {
        console.error('Expected array but got:', typeof response.data);
        setEvents([]);
      }
    } catch (err) {
      console.error('Error fetching events:', err);
      setEvents([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="card">
      <div className="card-header d-flex justify-content-between align-items-center">
        <h5>Tab Switch Events</h5>
        <button className="btn btn-sm btn-primary" onClick={fetchEvents}>
          Refresh
        </button>
      </div>
      <div className="card-body">
        {events.length === 0 ? (
          <p>No tab switch events recorded.</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-sm">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Quiz Attempt ID</th>
                  <th>Timestamp</th>
                  <th>Screenshot</th>
                </tr>
              </thead>
              <tbody>
                {events.map((event) => (
                  <tr key={event.id}>
                    <td>{event.username || `User ${event.userId || event.user?.id}`}</td>
                    <td>{event.quizAttemptId || event.quizAttempt?.id}</td>
                    <td>{new Date(event.timestamp).toLocaleString()}</td>
                    <td>
                      {event.screenshot && (
                        <img
                          src={`data:image/png;base64,${event.screenshot}`}
                          alt="Screenshot"
                          style={{ maxWidth: '200px', maxHeight: '150px', cursor: 'pointer' }}
                          onClick={() => window.open(`data:image/png;base64,${event.screenshot}`, '_blank')}
                        />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProctoringView;

