import React from 'react';

function ScoreHistory({ scores }) {
  if (scores.length === 0) {
    return <p>No past quiz attempts found.</p>;
  }

  return (
    <div className="table-responsive">
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Attempt ID</th>
            <th>Score</th>
            <th>Total Questions</th>
            <th>Percentage</th>
            <th>Submitted At</th>
          </tr>
        </thead>
        <tbody>
          {scores.map((score) => {
            const percentage = ((score.score / score.totalQuestions) * 100).toFixed(1);
            return (
              <tr key={score.quizAttemptId}>
                <td>{score.quizAttemptId}</td>
                <td>{score.score}</td>
                <td>{score.totalQuestions}</td>
                <td>{percentage}%</td>
                <td>{new Date(score.submittedAt).toLocaleString()}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default ScoreHistory;

