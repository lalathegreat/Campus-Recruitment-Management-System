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
import PlacementDrivesDashboard from './pages/PlacementDrivesDashboard';
import AIResumeAnalyzerDashboard from './pages/AIResumeAnalyzerDashboard';
import AnalyticsDashboard from './pages/AnalyticsDashboard';
import ReportsDashboard from './pages/ReportsDashboard';
import MessagesDashboard from './pages/MessagesDashboard';
import NotificationsDashboard from './pages/NotificationsDashboard';
import SettingsDashboard from './pages/SettingsDashboard';
import StudentProfileDashboard from './pages/StudentProfileDashboard';
import SkillTrackerDashboard from './pages/SkillTrackerDashboard';
import CoursesDashboard from './pages/CoursesDashboard';
import AssessmentDashboard from './pages/AssessmentDashboard';
import BookmarksDashboard from './pages/BookmarksDashboard';
import OfferLettersDashboard from './pages/OfferLettersDashboard';
import AlumniDashboard from './pages/AlumniDashboard';
import AIAssistantDashboard from './pages/AIAssistantDashboard';











// Mock/stub paths mapping to unified dashboard panels for clean UX
export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<PlacementDashboard />} />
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
          <Route path="/interviews"        element={<InterviewsDashboard />} />
          <Route path="/placement-drives"      element={<PlacementDrivesDashboard />} />
          <Route path="/ai-resume"             element={<AIResumeAnalyzerDashboard />} />
          <Route path="/ai-resume-analyzer"    element={<AIResumeAnalyzerDashboard />} />
          <Route path="/analytics"             element={<AnalyticsDashboard />} />
          <Route path="/analytics-reports"     element={<AnalyticsDashboard />} />
          <Route path="/reports"               element={<ReportsDashboard />} />
          <Route path="/messages"              element={<MessagesDashboard />} />
          <Route path="/notifications"         element={<NotificationsDashboard />} />
          <Route path="/settings"              element={<SettingsDashboard />} />
          <Route path="/student-profile"       element={<StudentProfileDashboard />} />
          <Route path="/student-profile/:id"   element={<StudentProfileDashboard />} />
          <Route path="/skill-tracker"         element={<SkillTrackerDashboard />} />
          <Route path="/skills-tracker"        element={<SkillTrackerDashboard />} />
          <Route path="/courses"               element={<CoursesDashboard />} />
          <Route path="/assessments"           element={<AssessmentDashboard />} />
          <Route path="/assessment-dashboard"  element={<AssessmentDashboard />} />
          <Route path="/bookmarks"             element={<BookmarksDashboard />} />
          <Route path="/offer-letters"         element={<OfferLettersDashboard />} />
          <Route path="/alumni"                element={<AlumniDashboard />} />
          <Route path="/alumni-dashboard"      element={<AlumniDashboard />} />
          <Route path="/ai-assistant"          element={<AIAssistantDashboard />} />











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
