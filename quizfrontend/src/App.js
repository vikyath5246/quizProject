import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Welcome from './pages/Welcome';
import Signup from './pages/Signup';
import AdminDashboard from './pages/AdminDashboard';
import UserDashboard from './pages/UserDashboard';
import Quiz from './pages/Quiz';
import QuizResults from './pages/QuizResults';
import { isAuthenticated, isAdmin } from './utils/auth';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function PrivateRoute({ children, adminOnly = false }) {
  if (!isAuthenticated()) {
    return <Navigate to="/" replace />;
  }
  if (adminOnly && !isAdmin()) {
    return <Navigate to="/user/dashboard" replace />;
  }
  return children;
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/admin/dashboard"
          element={
            <PrivateRoute adminOnly={true}>
              <AdminDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/user/dashboard"
          element={
            <PrivateRoute>
              <UserDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/user/quiz"
          element={
            <PrivateRoute>
              <Quiz />
            </PrivateRoute>
          }
        />
        <Route
          path="/user/quiz-results"
          element={
            <PrivateRoute>
              <QuizResults />
            </PrivateRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
