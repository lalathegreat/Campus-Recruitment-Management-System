import React, { useState } from 'react';
import { 
  FiSearch, FiCpu, FiBell, FiMessageSquare, FiSun, FiMoon, FiChevronDown 
} from 'react-icons/fi';
import './StudentPortal.css';

export default function StudentNavbar({ 
  themeMode, setThemeMode, globalSearch, setGlobalSearch, setAiChatOpen, aiChatOpen 
}) {
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  return (
    <header className="student-navbar">
      {/* Left Greeting */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-main)' }}>Good Morning, Arjun! 👋</h2>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Let's make today a step closer to your dream placement.</span>
        </div>
      </div>

      {/* Center Search Bar */}
      <div className="student-navbar-search">
        <span className="search-icon"><FiSearch /></span>
        <input 
          type="text" 
          placeholder="Search for jobs, companies, drives..." 
          value={globalSearch}
          onChange={(e) => setGlobalSearch(e.target.value)}
        />
        <span className="kbd-tag">⌘K</span>
      </div>

      {/* Right Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
        {/* AI Career Assistant Button */}
        <button 
          onClick={() => setAiChatOpen(!aiChatOpen)}
          style={{
            background: '#6D28D9', border: 'none', borderRadius: '8px',
            color: '#ffffff', padding: '0.5rem 1rem', fontSize: '0.8rem', fontWeight: 600,
            cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.35rem',
            transition: 'background-color 0.2s'
          }}
          onMouseEnter={e => e.currentTarget.style.backgroundColor = '#5b21b6'}
          onMouseLeave={e => e.currentTarget.style.backgroundColor = '#6D28D9'}
        >
          <FiCpu /> AI Career Assistant
        </button>

        {/* Action icons */}
        <div style={{ display: 'flex', gap: '1rem', fontSize: '1.15rem', color: 'var(--text-muted)', cursor: 'pointer', alignItems: 'center' }}>
          <span style={{ position: 'relative', display: 'flex' }} onClick={() => alert('View all notifications!')}>
            <FiBell />
            <span style={{
              width: '15px', height: '15px', background: '#EF4444', borderRadius: '50%',
              position: 'absolute', top: -6, right: -6, display: 'flex', alignItems: 'center',
              justifyContent: 'center', color: '#ffffff', fontSize: '0.65rem', fontWeight: 700
            }}>7</span>
          </span>
          <span style={{ position: 'relative', display: 'flex' }} onClick={() => alert('Open inbox!')}>
            <FiMessageSquare />
            <span style={{
              width: '15px', height: '15px', background: '#EF4444', borderRadius: '50%',
              position: 'absolute', top: -6, right: -6, display: 'flex', alignItems: 'center',
              justifyContent: 'center', color: '#ffffff', fontSize: '0.65rem', fontWeight: 700
            }}>3</span>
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
              <span>AP</span>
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
