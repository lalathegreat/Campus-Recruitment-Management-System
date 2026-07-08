import React, { useContext } from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Layout({ children, title }) {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getMenuLinks = () => {
    if (!user) return [];
    
    switch (user.roleName) {
      case 'Student':
        return [
          { path: '/student-dashboard', label: '📊 Dashboard' },
          { path: '/jobs', label: '💼 Jobs & Drives' },
          { path: '/profile', label: '👤 Profile & Education' }
        ];
      case 'Recruiter':
      case 'Company HR':
        return [
          { path: '/recruiter-dashboard', label: '📊 Dashboard' },
          { path: '/applicants', label: '👥 Applicants' },
          { path: '/post-job', label: '✍️ Post Job Opening' }
        ];
      case 'Placement Officer':
        return [
          { path: '/placement-dashboard', label: '📊 TPO Dashboard' },
          { path: '/drives', label: '🚗 Manage Drives' },
          { path: '/verify-profiles', label: '✔️ Verification Panel' },
          { path: '/analytics-reports', label: '📈 Reports & Analytics' }
        ];
      case 'Admin':
        return [
          { path: '/admin-dashboard', label: '📊 Admin Dashboard' },
          { path: '/manage-users', label: '⚙️ User Manager' },
          { path: '/audit-logs', label: '📜 System Logs' }
        ];
      default:
        return [];
    }
  };

  const links = getMenuLinks();
  const avatarInitials = user ? user.fullName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : 'TB';

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <h2>🤝 TalentBridge AI</h2>
        </div>
        <nav style={{ flex: 1 }}>
          <ul className="sidebar-menu">
            {links.map((link, idx) => (
              <li key={idx}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="sidebar-footer">
          <button 
            className="btn btn-secondary" 
            style={{ width: '100%', padding: '0.6rem' }} 
            onClick={handleLogout}
          >
            Log Out 🚪
          </button>
        </div>
      </aside>

      {/* Main Panel */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Navbar */}
        <header className="navbar">
          <h2 style={{ fontSize: '1.25rem', color: 'var(--text-main)' }}>{title || 'Dashboard'}</h2>
          
          <div className="nav-user">
            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              Logged in as <strong style={{ color: 'var(--text-main)' }}>{user ? user.roleName : 'User'}</strong>
            </span>
            <div className="nav-avatar">
              {avatarInitials}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>{user ? user.fullName : ''}</span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{user ? user.email : ''}</span>
            </div>
          </div>
        </header>

        {/* Content Body */}
        <main className="main-content">
          {children}
        </main>
      </div>
    </div>
  );
}
