import React from 'react';
import { 
  FiGrid, FiUsers, FiBriefcase, FiFileText, FiCalendar, 
  FiCpu, FiTrendingUp, FiPieChart, FiMessageSquare, FiBell, FiSettings 
} from 'react-icons/fi';
import './Dashboard.css';

export default function Sidebar({ activeTab, setActiveTab }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <FiGrid /> },
    { id: 'students', label: 'Students', icon: <FiUsers /> },
    { id: 'companies', label: 'Companies', icon: <FiBriefcase /> },
    { id: 'jobs', label: 'Job Openings', icon: <FiBriefcase /> },
    { id: 'applications', label: 'Applications', icon: <FiFileText /> },
    { id: 'interviews', label: 'Interviews', icon: <FiCalendar /> },
    { id: 'drives', label: 'Placement Drives', icon: <FiCalendar /> },
    { id: 'ai-resume', label: 'AI Resume Analyzer', icon: <FiCpu /> },
    { id: 'analytics', label: 'Analytics', icon: <FiTrendingUp /> },
    { id: 'reports', label: 'Reports', icon: <FiPieChart /> },
    { id: 'messages', label: 'Messages', icon: <FiMessageSquare /> },
    { id: 'notifications', label: 'Notifications', icon: <FiBell />, badge: 12 },
    { id: 'settings', label: 'Settings', icon: <FiSettings /> }
  ];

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
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); setActiveTab(item.id); }}
                className={`sidebar-navy-link ${activeTab === item.id ? 'active' : ''}`}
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

      {/* Footer Profile Card (Moved Above Upgrade Card) */}
      <div className="sidebar-navy-footer" style={{ borderTop: '1px solid #1e293b', borderBottom: '1px solid #1e293b' }}>
        <div className="sidebar-profile">
          <div className="sidebar-avatar" style={{ background: '#2563eb' }}>
            AV
            <span className="online-dot" />
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: '0.85rem', color: '#ffffff' }}>Arjun Verma</div>
            <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Placement Officer</div>
          </div>
        </div>
      </div>

      {/* Premium Upgrade Card */}
      <div className="upgrade-card" style={{ margin: '0.75rem 0.75rem 1.5rem' }}>
        <h4>Upgrade to Premium</h4>
        <p>Unlock advanced AI Insights and powerful reports.</p>
        <button onClick={() => alert('Upgrade flow initiated!')}>Upgrade Now</button>
      </div>
    </aside>
  );
}
