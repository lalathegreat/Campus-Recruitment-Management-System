import React from 'react';
import { 
  FiGrid, FiUsers, FiBriefcase, FiFileText, FiCalendar, 
  FiCpu, FiTrendingUp, FiPieChart, FiMessageSquare, FiBell, FiSettings, FiBookOpen, FiCompass, FiCheckSquare, FiBookmark
} from 'react-icons/fi';
import { Link } from 'react-router-dom';
import './Dashboard.css';


export default function Sidebar({ activeTab, setActiveTab, mode }) {
  const isRecruiter = mode === 'recruiter';
  const isAdmin     = mode === 'admin';

  const menuItems = isAdmin ? [
    { id: 'dashboard', label: 'Dashboard', icon: <FiGrid />, path: '/admin-dashboard' },
    { id: 'user-mgnt', label: 'User Management', icon: <FiUsers />, path: '/admin-dashboard' },
    { id: 'students', label: 'Students', icon: <FiUsers />, path: '/student-profile' },
    { id: 'companies', label: 'Companies', icon: <FiBriefcase />, path: '/companies' },
    { id: 'recruiters', label: 'Recruiters', icon: <FiBriefcase />, path: '/recruiter-dashboard' },
    { id: 'jobs', label: 'Job Openings', icon: <FiBriefcase />, path: '/job-openings' },
    { id: 'applications', label: 'Applications', icon: <FiFileText />, path: '/applications' },
    { id: 'interviews', label: 'Interviews', icon: <FiCalendar />, path: '/interviews' },
    { id: 'drives', label: 'Placement Drives', icon: <FiCalendar />, path: '/placement-drives' },
    { id: 'alumni', label: 'Alumni', icon: <FiUsers />, path: '/alumni' },
    { id: 'reports', label: 'Reports & Analytics', icon: <FiPieChart />, path: '/analytics' },
    { id: 'system-settings', label: 'System Settings', icon: <FiSettings />, path: '/settings' },
    { id: 'audit-logs', label: 'Audit Logs', icon: <FiFileText />, path: '/admin-dashboard' },
    { id: 'tickets', label: 'Support Tickets', icon: <FiCheckSquare />, path: '/admin-dashboard' },
    { id: 'messages', label: 'Messages', icon: <FiMessageSquare />, badge: 12, path: '/messages' },
    { id: 'notifications', label: 'Notifications', icon: <FiBell />, badge: 18, path: '/notifications' }
  ] : (isRecruiter ? [
    { id: 'dashboard', label: 'Dashboard', icon: <FiGrid />, path: '/recruiter-dashboard' },
    { id: 'jobs', label: 'Jobs', icon: <FiBriefcase />, path: '/job-openings' },
    { id: 'applications', label: 'Applications', icon: <FiFileText />, path: '/applications' },
    { id: 'candidates', label: 'Candidates', icon: <FiUsers />, path: '/student-profile' },
    { id: 'interviews', label: 'Interviews', icon: <FiCalendar />, path: '/interviews' },
    { id: 'shortlisted', label: 'Shortlisted', icon: <FiCheckSquare />, path: '/applications' },
    { id: 'offers', label: 'Offers', icon: <FiAward />, path: '/recruiter-dashboard' },
    { id: 'reports', label: 'Reports & Analytics', icon: <FiPieChart />, path: '/analytics' },
    { id: 'messages', label: 'Messages', icon: <FiMessageSquare />, badge: 12, path: '/messages' },
    { id: 'notifications', label: 'Notifications', icon: <FiBell />, badge: 15, path: '/notifications' },
    { id: 'company-profile', label: 'Company Profile', icon: <FiBriefcase />, path: '/companies' },
    { id: 'settings', label: 'Settings', icon: <FiSettings />, path: '/settings' }
  ] : [
    { id: 'dashboard', label: 'Dashboard', icon: <FiGrid />, path: '/placement-dashboard' },
    { id: 'students', label: 'Students', icon: <FiUsers />, path: '/student-profile' },
    { id: 'companies', label: 'Companies', icon: <FiBriefcase />, path: '/companies' },
    { id: 'jobs', label: 'Job Openings', icon: <FiBriefcase />, path: '/job-openings' },
    { id: 'applications', label: 'Applications', icon: <FiFileText />, path: '/applications' },
    { id: 'interviews', label: 'Interviews', icon: <FiCalendar />, path: '/interviews' },
    { id: 'drives', label: 'Placement Drives', icon: <FiCalendar />, path: '/placement-drives' },
    { id: 'ai-resume', label: 'AI Resume Analyzer', icon: <FiCpu />, path: '/ai-resume' },
    { id: 'analytics', label: 'Analytics', icon: <FiTrendingUp />, path: '/analytics' },
    { id: 'reports', label: 'Reports', icon: <FiPieChart />, path: '/reports' },
    { id: 'courses', label: 'Courses', icon: <FiBookOpen />, path: '/courses' },
    { id: 'assessments', label: 'Assessments', icon: <FiCheckSquare />, path: '/assessments' },
    { id: 'bookmarks', label: 'Bookmarks', icon: <FiBookmark />, path: '/bookmarks' },
    { id: 'offer-letters', label: 'Offer Letters', icon: <FiFileText />, path: '/offer-letters' },
    { id: 'alumni', label: 'Alumni Directory', icon: <FiUsers />, path: '/alumni' },
    { id: 'ai-assistant', label: 'AI Assistant', icon: <FiCpu />, path: '/ai-assistant' },
    { id: 'skill-tracker', label: 'Skill Tracker', icon: <FiCompass />, path: '/skill-tracker' },
    { id: 'messages', label: 'Messages', icon: <FiMessageSquare />, path: '/messages' },
    { id: 'notifications', label: 'Notifications', icon: <FiBell />, badge: 12, path: '/notifications' },
    { id: 'settings', label: 'Settings', icon: <FiSettings />, path: '/settings' }
  ]);

  return (
    <aside className="sidebar-navy">
      {/* Sidebar Logo Header */}
      <div className="sidebar-navy-logo">
        <div style={{
          width: '32px', height: '32px', borderRadius: '6px', backgroundColor: '#2563EB',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
          fontSize: '1.1rem', fontWeight: 'bold'
        }}>TB</div>
        <h2>
          TalentBridge AI
          <span>Placement & Recruitment</span>
        </h2>
      </div>

      {/* Menu Links */}
      <nav style={{ flex: 1, padding: '1.25rem 0.5rem', overflowY: 'auto' }}>
        <ul className="sidebar-navy-menu">
          {menuItems.map((item) => (
            <li key={item.id}>
              <Link
                to={item.path}
                onClick={() => setActiveTab && setActiveTab(item.id)}
                className={`sidebar-navy-link ${activeTab === item.id ? 'active' : ''}`}
                style={{ display: 'flex', alignItems: 'center', justify: 'space-between', width: '100%', textDecoration: 'none' }}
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
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer Profile Card */}
      <div className="sidebar-navy-footer" style={{ borderTop: '1px solid #1e293b', borderBottom: '1px solid #1e293b' }}>
        {isRecruiter && (
          <div className="sidebar-profile" style={{ marginBottom: '0.5rem', borderBottom: '1px solid #1e293b', paddingBottom: '0.5rem' }}>
            <div className="sidebar-avatar" style={{ background: '#10B981' }}>TN</div>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.82rem', color: '#ffffff' }}>TechNova Solutions</div>
              <div style={{ fontSize: '0.7rem', color: '#10B981', fontWeight: 700 }}>✓ Verified</div>
            </div>
          </div>
        )}
        <div className="sidebar-profile">
          <div className="sidebar-avatar" style={{ background: '#2563eb' }}>
            AV
            <span className="online-dot" />
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: '0.85rem', color: '#ffffff' }}>
              {isAdmin ? 'Admin User' : (isRecruiter ? 'Amit Verma' : 'Arjun Verma')}
            </div>
            <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
              {isAdmin ? 'Super Administrator' : (isRecruiter ? 'Senior Recruiter' : 'Placement Officer')}
            </div>
          </div>
        </div>
      </div>

      {/* Premium / Enterprise / System Monitor Upgrade Card */}
      <div className="upgrade-card" style={{ margin: '0.75rem 0.75rem 1.5rem' }}>
        {isAdmin ? (
          <>
            <h4>System Monitor <span style={{ color: '#10B981' }}>●</span></h4>
            <p>All systems are running smoothly and up to date.</p>
            <button onClick={() => alert('Redirecting to system health logs...')}>View System Health</button>
          </>
        ) : (
          <>
            <h4>{isRecruiter ? 'Enterprise Plan' : 'Upgrade to Premium'}</h4>
            <p>{isRecruiter ? 'Access premium candidates and talent pipelines.' : 'Unlock advanced AI Insights and powerful reports.'}</p>
            <button onClick={() => alert(isRecruiter ? 'Upgrade plan initiated!' : 'Upgrade flow initiated!')}>
              {isRecruiter ? 'Upgrade Plan' : 'Upgrade Now'}
            </button>
          </>
        )}
      </div>
    </aside>
  );
}

