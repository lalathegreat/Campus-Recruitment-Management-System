import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

// Pages imports
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import StudentDashboard from './pages/StudentDashboard';
import RecruiterDashboard from './pages/RecruiterDashboard';
import PlacementDashboard from './pages/PlacementDashboard';
import AdminDashboard from './pages/AdminDashboard';
import CompaniesDashboard from './pages/CompaniesDashboard';
import JobOpeningsDashboard from './pages/JobOpeningsDashboard';
import ApplicationsDashboard from './pages/ApplicationsDashboard';
import InterviewsDashboard from './pages/InterviewsDashboard';

// Mock/stub paths mapping to unified dashboard panels for clean UX
export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Student routes */}
          <Route path="/student-dashboard" element={<StudentDashboard />} />
          <Route path="/jobs" element={<LandingPage />} /> {/* Redirect to job search lists */}
          <Route path="/profile" element={<StudentDashboard />} /> {/* Profile widgets inside dashboard */}

          {/* Recruiter / HR routes */}
          <Route path="/recruiter-dashboard" element={<RecruiterDashboard />} />
          <Route path="/applicants" element={<RecruiterDashboard />} />
          <Route path="/post-job" element={<RecruiterDashboard />} />

          {/* Placement Officer routes */}
          <Route path="/placement-dashboard" element={<PlacementDashboard />} />
          <Route path="/drives" element={<PlacementDashboard />} />
          <Route path="/verify-profiles" element={<PlacementDashboard />} />
          <Route path="/analytics-reports" element={<PlacementDashboard />} />
          <Route path="/companies" element={<CompaniesDashboard />} />
          <Route path="/job-openings" element={<JobOpeningsDashboard />} />
          <Route path="/applications" element={<ApplicationsDashboard />} />
          <Route path="/interviews"   element={<InterviewsDashboard />} />

          {/* Admin routes */}
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/manage-users" element={<AdminDashboard />} />
          <Route path="/audit-logs" element={<AdminDashboard />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
