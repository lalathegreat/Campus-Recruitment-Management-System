import React, { useState } from 'react';
import { 
  FiMenu, FiSearch, FiCpu, FiBell, FiMessageSquare, FiSun, FiMoon, FiChevronDown 
} from 'react-icons/fi';
import './Dashboard.css';

export default function Navbar({ 
  themeMode, setThemeMode, globalSearch, setGlobalSearch, setAiChatOpen, aiChatOpen 
}) {
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  return (
    <header className="top-navbar">
      {/* Left: Greeting & Title */}
      <div className="top-navbar-title">
        <button style={{
          background: 'none', border: 'none', color: 'var(--text-main)', fontSize: '1.2rem',
          cursor: 'pointer', display: 'flex', alignItems: 'center'
        }} onClick={() => alert('Toggle sidebar drawer!')}>
          <FiMenu />
        </button>
        <div>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-main)' }}>Good Morning, Arjun! 👋</h2>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Here's what's happening with placements today.</span>
        </div>
      </div>

      {/* Center: Search Bar */}
      <div className="top-navbar-search">
        <span className="search-icon"><FiSearch /></span>
        <input 
          type="text" 
          placeholder="Search students, companies, jobs..." 
          value={globalSearch}
          onChange={(e) => setGlobalSearch(e.target.value)}
        />
        <span style={{
          position: 'absolute', right: '0.85rem', color: '#94a3b8', fontSize: '0.7rem',
          fontWeight: 700, background: '#f8fafc', padding: '0.15rem 0.35rem', borderRadius: '4px',
          border: '1px solid #e2e8f0'
        }}>⌘K</span>
      </div>

      {/* Right: Actions Menu */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
        {/* AI copilot button */}
        <button 
          onClick={() => setAiChatOpen(!aiChatOpen)}
          style={{
            background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '8px',
            color: '#2563EB', padding: '0.45rem 0.85rem', fontSize: '0.8rem', fontWeight: 600,
            cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.35rem'
          }}>
          <FiCpu /> AI Assistant
        </button>

        {/* Action icons */}
        <div style={{ display: 'flex', gap: '1rem', fontSize: '1.15rem', color: 'var(--text-muted)', cursor: 'pointer', alignItems: 'center' }}>
          <span style={{ position: 'relative', display: 'flex' }} onClick={() => alert('View all notifications!')}>
            <FiBell />
            <span style={{
              width: '15px', height: '15px', background: '#EF4444', borderRadius: '50%',
              position: 'absolute', top: -6, right: -6, display: 'flex', alignItems: 'center',
              justifyContent: 'center', color: '#ffffff', fontSize: '0.65rem', fontWeight: 700
            }}>3</span>
          </span>
          <span style={{ position: 'relative', display: 'flex' }} onClick={() => alert('Open inbox!')}>
            <FiMessageSquare />
            <span style={{
              width: '15px', height: '15px', background: '#EF4444', borderRadius: '50%',
              position: 'absolute', top: -6, right: -6, display: 'flex', alignItems: 'center',
              justifyContent: 'center', color: '#ffffff', fontSize: '0.65rem', fontWeight: 700
            }}>5</span>
          </span>
          <span style={{ display: 'flex' }} onClick={() => setThemeMode(themeMode === 'light' ? 'dark' : 'light')}>
            {themeMode === 'light' ? <FiMoon /> : <FiSun />}
          </span>
        </div>

        {/* Profile Avatar Dropdown */}
        <div style={{ position: 'relative' }}>
          <div 
            onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
            style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', cursor: 'pointer' }}
          >
            <div style={{
              width: '32px', height: '32px', borderRadius: '50%',
              background: '#2563EB', color: '#ffffff', display: 'flex',
              alignItems: 'center', justify: 'center', fontWeight: 700, fontSize: '0.8rem'
            }}>
              <span style={{ margin: 'auto' }}>AV</span>
            </div>
            <FiChevronDown style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }} />
          </div>

          {profileDropdownOpen && (
            <div style={{
              position: 'absolute', right: 0, marginTop: '0.5rem', width: '150px',
              background: '#ffffff', border: '1px solid var(--border)', borderRadius: '6px',
              boxShadow: 'var(--shadow-md)', zIndex: 1000, overflow: 'hidden'
            }}>
              <a href="#" style={{ display: 'block', padding: '0.5rem 1rem', fontSize: '0.8rem', color: 'var(--text-main)', textDecoration: 'none' }} onClick={() => { setProfileDropdownOpen(false); alert('My Profile'); }}>My Profile</a>
              <a href="#" style={{ display: 'block', padding: '0.5rem 1rem', fontSize: '0.8rem', color: 'var(--text-main)', textDecoration: 'none' }} onClick={() => { setProfileDropdownOpen(false); alert('Settings'); }}>Settings</a>
              <a href="/login" style={{ display: 'block', padding: '0.5rem 1rem', fontSize: '0.8rem', color: '#EF4444', textDecoration: 'none', borderTop: '1px solid var(--border)' }}>Log Out</a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
