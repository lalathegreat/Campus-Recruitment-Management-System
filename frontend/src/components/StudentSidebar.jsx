import React from 'react';
import { 
  FiGrid, FiUser, FiBriefcase, FiFileText, FiCalendar, FiCheckSquare,
  FiAward, FiCpu, FiTrendingUp, FiBook, FiMessageSquare, FiBell, FiBookmark, FiSettings 
} from 'react-icons/fi';
import './StudentPortal.css';

export default function StudentSidebar({ activeTab, setActiveTab }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <FiGrid /> },
    { id: 'profile', label: 'Profile', icon: <FiUser /> },
    { id: 'jobs', label: 'Jobs', icon: <FiBriefcase /> },
    { id: 'applications', label: 'Applications', icon: <FiFileText /> },
    { id: 'interviews', label: 'Interviews', icon: <FiCalendar /> },
    { id: 'assessments', label: 'Assessments', icon: <FiCheckSquare /> },
    { id: 'drives', label: 'Placement Drives', icon: <FiAward /> },
    { id: 'ai-resume', label: 'AI Resume Analyzer', icon: <FiCpu /> },
    { id: 'skills', label: 'Skill Tracker', icon: <FiTrendingUp /> },
    { id: 'courses', label: 'Courses', icon: <FiBook /> },
    { id: 'messages', label: 'Messages', icon: <FiMessageSquare />, badge: 3 },
    { id: 'notifications', label: 'Notifications', icon: <FiBell />, badge: 7 },
    { id: 'bookmarks', label: 'Bookmarks', icon: <FiBookmark /> },
    { id: 'settings', label: 'Settings', icon: <FiSettings /> }
  ];

  return (
    <aside className="student-sidebar">
      {/* Sidebar Logo Header */}
      <div className="student-sidebar-logo">
        <div style={{
          width: '32px', height: '32px', borderRadius: '6px', backgroundColor: '#2563EB',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
          fontSize: '1.1rem', fontWeight: 'bold'
        }}>TB</div>
        <h2>
          TalentBridge AI
          <span>Student Placement Portal</span>
        </h2>
      </div>

      {/* Menu Links */}
      <nav style={{ flex: 1, padding: '1.25rem 0.5rem', overflowY: 'auto' }}>
        <ul className="student-sidebar-menu">
          {menuItems.map((item) => (
            <li key={item.id}>
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); setActiveTab(item.id); }}
                className={`student-sidebar-link ${activeTab === item.id ? 'active' : ''}`}
                style={{ display: 'flex', alignItems: 'center', justify: 'space-between', width: '100%' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span style={{ fontSize: '1.05rem', display: 'flex', alignItems: 'center' }}>{item.icon}</span>
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span style={{
                    background: '#2563EB', color: '#ffffff', fontSize: '0.65rem',
                    fontWeight: 700, padding: '0.15rem 0.45rem', borderRadius: '10px'
                  }}>{item.badge}</span>
                )}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer Profile Card */}
      <div className="student-profile-card">
        <div className="student-avatar" style={{ background: '#2563eb' }}>
          AP
          <span className="online-dot" />
        </div>
        <div>
          <div style={{ fontWeight: 600, fontSize: '0.85rem', color: '#ffffff' }}>Arjun Patel</div>
          <div style={{ fontSize: '0.75rem', color: '#64748b' }}>B.Tech CSE – Final Year</div>
          <div style={{ fontSize: '0.7rem', color: '#475569' }}>Roll No: 21CS045</div>
        </div>
      </div>

      {/* Complete Your Profile Box */}
      <div className="completeness-card">
        <h4>Complete Your Profile</h4>
        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', fontSize: '0.7rem', color: '#94a3b8' }}>
          <span>85% Completed</span>
        </div>
        <div className="progress-bar-container" style={{ margin: '0.25rem 0' }}>
          <div className="progress-bar-fill green" style={{ width: '85%' }} />
        </div>
        <p>Add certifications, projects and skills to stand out.</p>
        <button onClick={() => alert('Profile editing flow!')}>Complete Now</button>
      </div>
    </aside>
  );
}
