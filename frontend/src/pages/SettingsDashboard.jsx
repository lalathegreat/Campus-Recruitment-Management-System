import React, { useState, useEffect } from 'react';
import {
  FiSearch, FiBell, FiMessageSquare, FiMoon, FiSun,
  FiChevronDown, FiUser, FiSettings, FiLock, FiMail,
  FiShield, FiUsers, FiSliders, FiShare2, FiDatabase,
  FiHardDrive, FiActivity, FiHelpCircle, FiLogOut,
  FiDownload, FiXOctagon, FiAlertOctagon, FiUpload, FiPlus
} from 'react-icons/fi';
import Sidebar from '../components/Sidebar';
import '../components/Dashboard.css';
import '../components/Settings.css';

/* ═══ SAMPLE SETTINGS CATEGORIES ═══════════════════════════ */
const MENU_ITEMS = [
  { id: 'profile', label: 'Profile Settings', icon: <FiUser /> },
  { id: 'account', label: 'Account Settings', icon: <FiSettings /> },
  { id: 'notifications', label: 'Notification Settings', icon: <FiBell /> },
  { id: 'email', label: 'Email Settings', icon: <FiMail /> },
  { id: 'security', label: 'Privacy & Security', icon: <FiShield /> },
  { id: 'users', label: 'User Management', icon: <FiUsers /> },
  { id: 'roles', label: 'Role & Permissions', icon: <FiLock /> },
  { id: 'preferences', label: 'System Preferences', icon: <FiSliders /> },
  { id: 'integrations', label: 'Integrations', icon: <FiShare2 /> },
  { id: 'data', label: 'Data Management', icon: <FiDatabase /> },
  { id: 'backup', label: 'Backup & Restore', icon: <FiHardDrive /> },
  { id: 'activity', label: 'Activity Logs', icon: <FiActivity /> },
  { id: 'help', label: 'Help & Support', icon: <FiHelpCircle /> },
];

/* ═══ MAIN PAGE ═══════════════════════════════════════════ */
export default function SettingsDashboard() {
  const [activeTab,    setActiveTab]    = useState('settings');
  const [theme,        setTheme]        = useState('light');
  const [search,       setSearch]       = useState('');
  const [activeMenu,   setActiveMenu]   = useState('profile');
  const [successToast, setSuccessToast] = useState(false);

  // Form Fields State
  const [fullName,    setFullName]    = useState('Placement Officer');
  const [email,       setEmail]       = useState('placement.officer@college.edu.in');
  const [phone,       setPhone]       = useState('98765 43210');
  const [countryCode, setCountryCode] = useState('+91');
  const [designation, setDesignation] = useState('Placement Officer');
  const [department,  setDepartment]  = useState('Training & Placement');
  const [empId,       setEmpId]       = useState('TP-2024-001');
  const [location,    setLocation]    = useState('Bangalore, Karnataka');
  const [about,       setAbout]       = useState('Dedicated placement professional with 8+ years of experience in talent acquisition, student mentoring and corporate relations.');

  // Social Links State
  const [linkedin, setLinkedin] = useState('https://linkedin.com/in/placementofficer');
  const [twitter,  setTwitter]  = useState('https://twitter.com/placementofficer');
  const [website,  setWebsite]  = useState('https://college.edu.in/placement');

  // Preferences Toggles State
  const [prefEmail,  setPrefEmail]  = useState(true);
  const [prefSMS,    setPrefSMS]    = useState(true);
  const [prefPush,   setPrefPush]   = useState(true);
  const [prefDark,   setPrefDark]   = useState(false);
  const [prefLogout, setPrefLogout] = useState(true);
  const [prefSound,  setPrefSound]  = useState(false);

  // Role & Permissions State
  const [rolesList, setRolesList] = useState([
    { id: 1, name: 'Placement Officer', color: '#6D28D9', members: 3, canManageStudents: true, canManageCompanies: true, canViewReports: true, canManageDrives: true, canManageInterviews: true, canAccessAdmin: false },
    { id: 2, name: 'Student',           color: '#2563EB', members: 248, canManageStudents: false, canManageCompanies: false, canViewReports: false, canManageDrives: false, canManageInterviews: false, canAccessAdmin: false },
    { id: 3, name: 'Company Recruiter', color: '#10B981', members: 46, canManageStudents: false, canManageCompanies: true, canViewReports: true, canManageDrives: false, canManageInterviews: true, canAccessAdmin: false },
    { id: 4, name: 'Administrator',     color: '#EF4444', members: 2, canManageStudents: true, canManageCompanies: true, canViewReports: true, canManageDrives: true, canManageInterviews: true, canAccessAdmin: true },
  ]);
  const [selectedRole,   setSelectedRole]   = useState(null);
  const [editingPerms,   setEditingPerms]   = useState(null);

  // Help & Support State
  const [ticketSubject,  setTicketSubject]  = useState('');
  const [ticketMessage,  setTicketMessage]  = useState('');
  const [ticketCategory, setTicketCategory] = useState('Technical Issue');
  const [ticketSuccess,  setTicketSuccess]  = useState(false);
  const [openFaq,        setOpenFaq]        = useState(null);

  const FAQS = [
    { q: 'How do I add a new placement drive?', a: 'Go to Placement Drives → click "+ New Drive" button → fill the drive form with company details, date, and eligibility criteria.' },
    { q: 'How do I export student data?', a: 'Navigate to Reports Dashboard → click "Create New Report" → select Student category → choose Excel format → click Generate Report.' },
    { q: 'How do I reset a student password?', a: 'Go to Settings → User Management → find the student row → click "Permissions" → use the "Reset Password" option.' },
    { q: 'How do I invite a company recruiter?', a: 'Go to Companies page → click the company name → in the Recruiters tab → click "Invite Recruiter" and enter their corporate email.' },
    { q: 'How does the AI Resume Analyzer work?', a: 'Upload a PDF/DOCX resume in the AI Resume Analyzer page. Our AI parses the file and scores the candidate on skills, experience, and job-role fit in under 15 seconds.' },
  ];

  const PERM_KEYS = [
    { key: 'canManageStudents',   label: 'Manage Students',    desc: 'Create, edit and remove student profiles' },
    { key: 'canManageCompanies',  label: 'Manage Companies',   desc: 'Add companies, update details and contacts' },
    { key: 'canViewReports',      label: 'View Reports',       desc: 'Access analytics and generate reports' },
    { key: 'canManageDrives',     label: 'Manage Drives',      desc: 'Create and schedule placement drives' },
    { key: 'canManageInterviews', label: 'Manage Interviews',  desc: 'Schedule, edit and cancel interviews' },
    { key: 'canAccessAdmin',      label: 'Admin Panel Access', desc: 'Full administrator control panel access' },
  ];

  const handleTogglePerm = (roleId, permKey) => {
    setRolesList(prev => prev.map(r => r.id === roleId ? { ...r, [permKey]: !r[permKey] } : r));
  };

  const handleSubmitTicket = (e) => {
    e.preventDefault();
    if (!ticketSubject.trim() || !ticketMessage.trim()) return;
    setTicketSuccess(true);
    setTicketSubject('');
    setTicketMessage('');
    setTimeout(() => setTicketSuccess(false), 4000);
  };

  // Save changes handler
  const handleSave = () => {
    setSuccessToast(true);
    setTimeout(() => setSuccessToast(false), 3000);
  };


  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f8fafc', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div style={{ flex: 1, marginLeft: '260px', display: 'flex', flexDirection: 'column' }}>
        {/* TOP NAVBAR */}
        <header className="top-navbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', color: 'var(--text-muted)' }}>☰</button>
            <div>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>Settings</h2>
              <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>Manage your account, system preferences and platform settings.</span>
            </div>
          </div>
          <div className="top-navbar-search" style={{ maxWidth: 340 }}>
            <span className="search-icon"><FiSearch /></span>
            <input type="text" placeholder="Search settings..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button className="btn-request-feature" onClick={() => alert('Request Feature modal opened...')}><FiPlus size={14}/> Request Feature</button>
            <div style={{ display: 'flex', gap: '1rem', fontSize: '1.15rem', color: 'var(--text-muted)', cursor: 'pointer', alignItems: 'center' }}>
              <span style={{ position: 'relative' }}>
                <FiBell />
                <span style={{ position: 'absolute', top: -6, right: -6, width: 15, height: 15, background: '#EF4444', borderRadius: '50%', display: 'flex', alignItems: 'center', justify: 'center', color: '#fff', fontSize: '0.6rem', fontWeight: 700 }}>23</span>
              </span>
              <span style={{ position: 'relative' }}>
                <FiMessageSquare />
                <span style={{ position: 'absolute', top: -6, right: -6, width: 15, height: 15, background: '#EF4444', borderRadius: '50%', display: 'flex', alignItems: 'center', justify: 'center', color: '#fff', fontSize: '0.6rem', fontWeight: 700 }}>6</span>
              </span>
              <span onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}>
                {theme === 'light' ? <FiMoon /> : <FiSun />}
              </span>
            </div>
            <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#2563EB', color: '#fff', display: 'flex', alignItems: 'center', justify: 'center', fontWeight: 700, fontSize: '0.8rem' }}>AV</div>
          </div>
        </header>

        {/* MAIN BODY AREA */}
        <div style={{ padding: '2rem', marginTop: '70px' }}>

          {/* Success Toast */}
          {successToast && (
            <div style={{ background: '#d1fae5', border: '1px solid #10B981', color: '#065f46', padding: '0.75rem 1.25rem', borderRadius: 8, fontSize: '0.82rem', fontWeight: 700, marginBottom: '1.25rem', display: 'flex', justifyItems: 'space-between', alignItems: 'center' }}>
              <span>✓ Settings saved successfully! Changes are updated globally.</span>
              <button onClick={() => setSuccessToast(false)} style={{ marginLeft: 'auto', background: 'none', border: 'none', color: 'inherit', fontWeight: 'bold', cursor: 'pointer' }}>×</button>
            </div>
          )}

          <div className="settings-grid">

            {/* LEFT COLUMN: Settings Menu */}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div className="settings-nav-panel">
                <span style={{ fontSize: '0.66rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-muted)', padding: '0.45rem 0.85rem' }}>Settings</span>
                {MENU_ITEMS.map(item => (
                  <button key={item.id} className={`settings-nav-item ${activeMenu === item.id ? 'active' : ''}`} onClick={() => setActiveMenu(item.id)}>
                    <span className="settings-nav-icon">{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>

              <div className="need-help-card">
                <h4 className="need-help-title">Need Help?</h4>
                <p className="need-help-desc">Our support team is here to help you with any questions.</p>
                <button className="btn-contact-support" onClick={() => alert('Support ticket raised...')}><FiHelpCircle size={12}/> Contact Support</button>
              </div>
            </div>

            {/* CENTER COLUMN: Main Preferences Form */}
            <div className="settings-form-panel">
              {activeMenu === 'profile' && (
                <div>
                  <div className="settings-form-header">
                    <div>
                      <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800 }}>Profile Settings</h3>
                      <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>Manage your personal information and profile details.</span>
                    </div>
                    <button className="btn-save-settings" onClick={handleSave}>Save Changes</button>
                  </div>

                  {/* Profile Information Block */}
                  <h4 className="settings-section-title">Profile Information</h4>
                  <div className="settings-avatar-row">
                    <div className="settings-avatar-circle" onClick={() => alert('Photo file picker opened...')}>
                      <div style={{ width: '100%', height: '100%', background: '#2563EB', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 700 }}>AV</div>
                    </div>
                    <div>
                      <button className="btn-request-feature" style={{ padding: '0.3rem 0.75rem', fontSize: '0.74rem' }} onClick={() => alert('File picker opened...')}><FiUpload size={12}/> Upload Photo</button>
                      <span style={{ display: 'block', fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>JPG, PNG or GIF. Max size 2MB.</span>
                    </div>
                  </div>

                  <div className="settings-fields-grid">
                    <div className="settings-field-group">
                      <label className="settings-label">Full Name</label>
                      <input type="text" className="settings-input" value={fullName} onChange={e => setFullName(e.target.value)} />
                    </div>
                    <div className="settings-field-group">
                      <label className="settings-label">Email Address</label>
                      <input type="email" className="settings-input" value={email} onChange={e => setEmail(e.target.value)} />
                    </div>
                    <div className="settings-field-group">
                      <label className="settings-label">Phone Number</label>
                      <div className="settings-phone-wrapper">
                        <select className="settings-select settings-phone-country" value={countryCode} onChange={e => setCountryCode(e.target.value)}>
                          <option>+91</option><option>+1</option><option>+44</option>
                        </select>
                        <input type="text" className="settings-input" style={{ flex: 1 }} value={phone} onChange={e => setPhone(e.target.value)} />
                      </div>
                    </div>
                    <div className="settings-field-group">
                      <label className="settings-label">Designation</label>
                      <input type="text" className="settings-input" value={designation} onChange={e => setDesignation(e.target.value)} />
                    </div>
                    <div className="settings-field-group">
                      <label className="settings-label">Department</label>
                      <select className="settings-select" value={department} onChange={e => setDepartment(e.target.value)}>
                        <option>Training & Placement</option><option>Administration</option><option>Computer Engineering</option>
                      </select>
                    </div>
                    <div className="settings-field-group">
                      <label className="settings-label">Employee ID</label>
                      <input type="text" className="settings-input" value={empId} onChange={e => setEmpId(e.target.value)} />
                    </div>
                    <div className="settings-field-group" style={{ gridColumn: 'span 2' }}>
                      <label className="settings-label">Location</label>
                      <input type="text" className="settings-input" value={location} onChange={e => setLocation(e.target.value)} />
                    </div>
                  </div>

                  {/* About section */}
                  <h4 className="settings-section-title">About</h4>
                  <div className="settings-field-group" style={{ marginBottom: '1.5rem' }}>
                    <textarea className="settings-input" style={{ height: 80, resize: 'none' }} value={about} onChange={e => setAbout(e.target.value)} maxLength={300} />
                    <span style={{ fontSize: '0.67rem', color: 'var(--text-muted)', textAlign: 'right', display: 'block' }}>{about.length}/300</span>
                  </div>

                  {/* Social Profiles */}
                  <h4 className="settings-section-title">Social Profiles</h4>
                  <div className="settings-fields-grid" style={{ marginBottom: '1.5rem' }}>
                    <div className="settings-field-group">
                      <label className="settings-label">LinkedIn</label>
                      <input type="text" className="settings-input" value={linkedin} onChange={e => setLinkedin(e.target.value)} />
                    </div>
                    <div className="settings-field-group">
                      <label className="settings-label">Twitter / X</label>
                      <input type="text" className="settings-input" value={twitter} onChange={e => setTwitter(e.target.value)} />
                    </div>
                    <div className="settings-field-group" style={{ gridColumn: 'span 2' }}>
                      <label className="settings-label">Website</label>
                      <input type="text" className="settings-input" value={website} onChange={e => setWebsite(e.target.value)} />
                    </div>
                  </div>

                  {/* Preferences */}
                  <h4 className="settings-section-title">Preferences</h4>
                  <div className="settings-toggle-grid">
                    <div className="settings-toggle-row">
                      <div className="settings-toggle-info">
                        <span className="settings-toggle-lbl">Email Notifications</span>
                        <span className="settings-toggle-desc">Receive email notifications for important updates</span>
                      </div>
                      <label className="switch">
                        <input type="checkbox" checked={prefEmail} onChange={e => setPrefEmail(e.target.checked)} />
                        <span className="slider" />
                      </label>
                    </div>
                    <div className="settings-toggle-row">
                      <div className="settings-toggle-info">
                        <span className="settings-toggle-lbl">Dark Mode</span>
                        <span className="settings-toggle-desc">Enable dark mode across the platform</span>
                      </div>
                      <label className="switch">
                        <input type="checkbox" checked={prefDark} onChange={e => { setPrefDark(e.target.checked); alert('Dark Mode configuration updated.'); }} />
                        <span className="slider" />
                      </label>
                    </div>
                    <div className="settings-toggle-row">
                      <div className="settings-toggle-info">
                        <span className="settings-toggle-lbl">SMS Notifications</span>
                        <span className="settings-toggle-desc">Receive SMS alerts for critical notifications</span>
                      </div>
                      <label className="switch">
                        <input type="checkbox" checked={prefSMS} onChange={e => setPrefSMS(e.target.checked)} />
                        <span className="slider" />
                      </label>
                    </div>
                    <div className="settings-toggle-row">
                      <div className="settings-toggle-info">
                        <span className="settings-toggle-lbl">Auto Logout</span>
                        <span className="settings-toggle-desc">Automatically logout after 30 minutes of inactivity</span>
                      </div>
                      <label className="switch">
                        <input type="checkbox" checked={prefLogout} onChange={e => setPrefLogout(e.target.checked)} />
                        <span className="slider" />
                      </label>
                    </div>
                    <div className="settings-toggle-row">
                      <div className="settings-toggle-info">
                        <span className="settings-toggle-lbl">Push Notifications</span>
                        <span className="settings-toggle-desc">Receive push notifications on your devices</span>
                      </div>
                      <label className="switch">
                        <input type="checkbox" checked={prefPush} onChange={e => setPrefPush(e.target.checked)} />
                        <span className="slider" />
                      </label>
                    </div>
                    <div className="settings-toggle-row">
                      <div className="settings-toggle-info">
                        <span className="settings-toggle-lbl">Sound Alerts</span>
                        <span className="settings-toggle-desc">Play sound for new notifications</span>
                      </div>
                      <label className="switch">
                        <input type="checkbox" checked={prefSound} onChange={e => setPrefSound(e.target.checked)} />
                        <span className="slider" />
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {activeMenu === 'account' && (
                <div>
                  <div className="settings-form-header">
                    <div>
                      <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800 }}>Account Settings</h3>
                      <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>Manage your credentials and login access.</span>
                    </div>
                    <button className="btn-save-settings" onClick={handleSave}>Save Password</button>
                  </div>

                  <h4 className="settings-section-title">Change Password</h4>
                  <div className="settings-fields-grid" style={{ marginBottom: '1.5rem' }}>
                    <div className="settings-field-group" style={{ gridColumn: 'span 2' }}>
                      <label className="settings-label">Current Password</label>
                      <input type="password" placeholder="••••••••" className="settings-input" />
                    </div>
                    <div className="settings-field-group">
                      <label className="settings-label">New Password</label>
                      <input type="password" placeholder="••••••••" className="settings-input" />
                    </div>
                    <div className="settings-field-group">
                      <label className="settings-label">Confirm New Password</label>
                      <input type="password" placeholder="••••••••" className="settings-input" />
                    </div>
                  </div>

                  <h4 className="settings-section-title" style={{ color: 'var(--danger)' }}>Danger Zone</h4>
                  <div style={{ padding: '1rem', border: '1px solid #fecaca', background: '#fef2f2', borderRadius: 8, display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                    <strong style={{ fontSize: '0.8rem', color: 'var(--danger)' }}>Deactivate Account</strong>
                    <p style={{ margin: 0, fontSize: '0.74rem', color: 'var(--text-muted)' }}>This will hide your profile from all recruiter lists and suspend access temporarily.</p>
                    <button className="btn-request-feature" style={{ background: 'var(--danger)', color: '#fff', border: 'none', width: 'fit-content', marginTop: '0.25rem', padding: '0.4rem 0.85rem' }} onClick={() => alert('Account deactivation requested.')}>Deactivate Account</button>
                  </div>
                </div>
              )}

              {activeMenu === 'notifications' && (
                <div>
                  <div className="settings-form-header">
                    <div>
                      <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800 }}>Notification Settings</h3>
                      <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>Configure alerts and preferences.</span>
                    </div>
                    <button className="btn-save-settings" onClick={handleSave}>Save Choices</button>
                  </div>

                  <h4 className="settings-section-title">Communication Channels</h4>
                  <div className="settings-toggle-grid">
                    <div className="settings-toggle-row">
                      <div className="settings-toggle-info">
                        <span className="settings-toggle-lbl">Push Notifications</span>
                        <span className="settings-toggle-desc">Alerts directly in active browser tabs</span>
                      </div>
                      <label className="switch">
                        <input type="checkbox" checked={prefPush} onChange={e => setPrefPush(e.target.checked)} />
                        <span className="slider" />
                      </label>
                    </div>
                    <div className="settings-toggle-row">
                      <div className="settings-toggle-info">
                        <span className="settings-toggle-lbl">SMS Alerts</span>
                        <span className="settings-toggle-desc">Instant text updates for mock proctoring results</span>
                      </div>
                      <label className="switch">
                        <input type="checkbox" checked={prefSMS} onChange={e => setPrefSMS(e.target.checked)} />
                        <span className="slider" />
                      </label>
                    </div>
                    <div className="settings-toggle-row">
                      <div className="settings-toggle-info">
                        <span className="settings-toggle-lbl">Sound Effects</span>
                        <span className="settings-toggle-desc">Chimes on incoming support tickets or chat replies</span>
                      </div>
                      <label className="switch">
                        <input type="checkbox" checked={prefSound} onChange={e => setPrefSound(e.target.checked)} />
                        <span className="slider" />
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {activeMenu === 'email' && (
                <div>
                  <div className="settings-form-header">
                    <div>
                      <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800 }}>Email Settings</h3>
                      <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>Manage newsletter digests and weekly updates.</span>
                    </div>
                    <button className="btn-save-settings" onClick={handleSave}>Save Choices</button>
                  </div>

                  <h4 className="settings-section-title">System Digests</h4>
                  <div className="settings-toggle-grid">
                    <div className="settings-toggle-row">
                      <div className="settings-toggle-info">
                        <span className="settings-toggle-lbl">Weekly Reports</span>
                        <span className="settings-toggle-desc">Receive aggregated student performance matrices on Mondays</span>
                      </div>
                      <label className="switch">
                        <input type="checkbox" checked={prefEmail} onChange={e => setPrefEmail(e.target.checked)} />
                        <span className="slider" />
                      </label>
                    </div>
                    <div className="settings-toggle-row">
                      <div className="settings-toggle-info">
                        <span className="settings-toggle-lbl">Recruiter Requests</span>
                        <span className="settings-toggle-desc">Get alert emails when Google/Microsoft HR views profiles</span>
                      </div>
                      <label className="switch">
                        <input type="checkbox" checked={prefLogout} onChange={e => setPrefLogout(e.target.checked)} />
                        <span className="slider" />
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {activeMenu === 'security' && (
                <div>
                  <div className="settings-form-header">
                    <div>
                      <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800 }}>Privacy & Security</h3>
                      <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>Manage account access and active sessions.</span>
                    </div>
                    <button className="btn-save-settings" onClick={handleSave}>Save Settings</button>
                  </div>

                  <h4 className="settings-section-title">Two-Factor Authentication</h4>
                  <div className="settings-toggle-row" style={{ border: '1px solid var(--border)', borderRadius: 10, padding: '0.85rem', marginBottom: '1.5rem' }}>
                    <div className="settings-toggle-info">
                      <span className="settings-toggle-lbl" style={{ fontWeight: 700 }}>2FA Security Verification</span>
                      <span className="settings-toggle-desc">Require verification code from authenticator app.</span>
                    </div>
                    <label className="switch">
                      <input type="checkbox" defaultChecked />
                      <span className="slider" />
                    </label>
                  </div>

                  <h4 className="settings-section-title">Active Devices</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {[
                      { os: 'Apple MacBook Pro (M2)', browser: 'Safari Browser • Active Now', ip: '192.168.1.15' },
                      { os: 'Windows Desktop PC', browser: 'Google Chrome Browser • Last active 2h ago', ip: '110.45.2.89' }
                    ].map((dev, i) => (
                      <div key={i} style={{ border: '1px solid var(--border)', borderRadius: 10, padding: '0.85rem', background: '#f8fafc', display: 'flex', justifyItems: 'space-between', alignItems: 'center' }}>
                        <div>
                          <strong style={{ fontSize: '0.82rem', display: 'block' }}>{dev.os}</strong>
                          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{dev.browser} • IP: {dev.ip}</span>
                        </div>
                        <button className="btn-request-feature" style={{ padding: '0.35rem 0.65rem', fontSize: '0.72rem' }} onClick={() => alert('Session revoked.')}>Revoke</button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeMenu === 'users' && (
                <div>
                  <div className="settings-form-header">
                    <div>
                      <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800 }}>User Management</h3>
                      <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>Manage user roles and platform permissions.</span>
                    </div>
                    <button className="btn-save-settings" onClick={() => alert('Add member modal opened!')}>+ Add Member</button>
                  </div>

                  <h4 className="settings-section-title">Committee Coordinators</h4>
                  <div style={{ overflowX: 'auto', border: '1px solid var(--border)', borderRadius: 10 }}>
                    <table className="assess-table" style={{ border: 'none', width: '100%' }}>
                      <thead><tr>
                        <th>Name</th><th>Role</th><th>Email</th><th>Actions</th>
                      </tr></thead>
                      <tbody>
                        <tr>
                          <td><strong>Rahul Sharma</strong></td>
                          <td>Student Coordinator</td>
                          <td>student1@talentbridge.com</td>
                          <td><button className="btn-request-feature" style={{ padding: '0.2rem 0.5rem', fontSize: '0.7rem' }} onClick={() => alert('Editing permissions...')}>Permissions</button></td>
                        </tr>
                        <tr>
                          <td><strong>Sarah Jenkins</strong></td>
                          <td>Company HR</td>
                          <td>hr@google.com</td>
                          <td><button className="btn-request-feature" style={{ padding: '0.2rem 0.5rem', fontSize: '0.7rem' }} onClick={() => alert('Editing permissions...')}>Permissions</button></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeMenu === 'roles' && (
                <div>
                  <div className="settings-form-header">
                    <div>
                      <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800 }}>Role & Permissions</h3>
                      <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>Configure what each role can access and manage on the platform.</span>
                    </div>
                    <button className="btn-save-settings" onClick={handleSave}>Save Permissions</button>
                  </div>

                  {/* Role Cards Grid */}
                  <h4 className="settings-section-title">Platform Roles</h4>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem', marginBottom: '1.5rem' }}>
                    {rolesList.map(role => (
                      <div key={role.id}
                        onClick={() => setSelectedRole(selectedRole?.id === role.id ? null : role)}
                        style={{
                          border: `2px solid ${selectedRole?.id === role.id ? role.color : 'var(--border)'}`,
                          borderRadius: 10, padding: '0.9rem 1.1rem', background: selectedRole?.id === role.id ? `${role.color}12` : '#fafafa',
                          cursor: 'pointer', transition: 'all 0.2s'
                        }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                            <div style={{ width: 10, height: 10, borderRadius: '50%', background: role.color }} />
                            <strong style={{ fontSize: '0.85rem' }}>{role.name}</strong>
                          </div>
                          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', background: '#f1f5f9', padding: '0.15rem 0.5rem', borderRadius: 20 }}>
                            {role.members} {role.members === 1 ? 'member' : 'members'}
                          </span>
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                          {PERM_KEYS.filter(pk => role[pk.key]).map(pk => (
                            <span key={pk.key} style={{ fontSize: '0.62rem', background: `${role.color}22`, color: role.color, padding: '0.1rem 0.45rem', borderRadius: 20, fontWeight: 600 }}>
                              {pk.label}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Permission Matrix — shows when a role is selected */}
                  {selectedRole && (() => {
                    const role = rolesList.find(r => r.id === selectedRole.id);
                    return (
                      <div style={{ border: `1px solid ${role.color}55`, borderRadius: 12, overflow: 'hidden' }}>
                        <div style={{ background: `${role.color}18`, padding: '0.75rem 1.1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${role.color}33` }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                            <div style={{ width: 10, height: 10, borderRadius: '50%', background: role.color }} />
                            <strong style={{ fontSize: '0.88rem' }}>{role.name} — Permission Matrix</strong>
                          </div>
                          <button onClick={() => setSelectedRole(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: 1 }}>×</button>
                        </div>
                        <div style={{ padding: '0.25rem 0' }}>
                          {PERM_KEYS.map((pk, i) => (
                            <div key={pk.key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.7rem 1.1rem', borderBottom: i < PERM_KEYS.length - 1 ? '1px solid var(--border)' : 'none', background: '#fff' }}>
                              <div>
                                <p style={{ margin: 0, fontSize: '0.82rem', fontWeight: 600 }}>{pk.label}</p>
                                <p style={{ margin: 0, fontSize: '0.7rem', color: 'var(--text-muted)' }}>{pk.desc}</p>
                              </div>
                              <label className="switch">
                                <input type="checkbox" checked={role[pk.key]} onChange={() => handleTogglePerm(role.id, pk.key)} />
                                <span className="slider" />
                              </label>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })()}

                  {!selectedRole && (
                    <div style={{ textAlign: 'center', padding: '1.5rem', color: 'var(--text-muted)', fontSize: '0.8rem', background: '#f8fafc', borderRadius: 10, border: '1px dashed var(--border)' }}>
                      👆 Click any role card above to view and edit its permission matrix
                    </div>
                  )}
                </div>
              )}

              {activeMenu === 'help' && (
                <div>
                  <div className="settings-form-header">
                    <div>
                      <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800 }}>Help & Support</h3>
                      <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>Browse FAQs, submit a ticket, or contact our support team.</span>
                    </div>
                  </div>

                  {/* Quick Links */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', marginBottom: '1.5rem' }}>
                    {[
                      { icon: '📖', label: 'Documentation', sub: 'Platform user guides', color: '#dbeafe', textColor: '#1d4ed8' },
                      { icon: '🎥', label: 'Video Tutorials', sub: 'Step-by-step walkthroughs', color: '#d1fae5', textColor: '#065f46' },
                      { icon: '💬', label: 'Live Chat', sub: 'Chat with support agents', color: '#ede9fe', textColor: '#5b21b6' },
                    ].map((card, i) => (
                      <div key={i} onClick={() => alert(`Opening ${card.label}...`)} style={{ background: card.color, border: `1px solid ${card.color}`, borderRadius: 10, padding: '1rem', cursor: 'pointer', textAlign: 'center', transition: 'transform 0.15s' }}
                        onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                        onMouseLeave={e => e.currentTarget.style.transform = 'none'}>
                        <div style={{ fontSize: '1.6rem', marginBottom: '0.3rem' }}>{card.icon}</div>
                        <p style={{ margin: 0, fontWeight: 700, fontSize: '0.82rem', color: card.textColor }}>{card.label}</p>
                        <p style={{ margin: 0, fontSize: '0.68rem', color: card.textColor, opacity: 0.75 }}>{card.sub}</p>
                      </div>
                    ))}
                  </div>

                  {/* FAQ Accordion */}
                  <h4 className="settings-section-title">Frequently Asked Questions</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem' }}>
                    {FAQS.map((faq, i) => (
                      <div key={i} style={{ border: '1px solid var(--border)', borderRadius: 10, overflow: 'hidden' }}>
                        <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ width: '100%', background: openFaq === i ? '#f5f3ff' : '#fff', border: 'none', padding: '0.8rem 1rem', textAlign: 'left', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '0.82rem', fontWeight: 600, color: openFaq === i ? '#6D28D9' : 'var(--text-main)' }}>{faq.q}</span>
                          <span style={{ fontSize: '1rem', color: 'var(--text-muted)', transition: 'transform 0.2s', transform: openFaq === i ? 'rotate(180deg)' : 'rotate(0deg)' }}>▾</span>
                        </button>
                        {openFaq === i && (
                          <div style={{ padding: '0.75rem 1rem', background: '#faf5ff', borderTop: '1px solid #ede9fe' }}>
                            <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>{faq.a}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Submit a Ticket */}
                  <h4 className="settings-section-title">Submit a Support Ticket</h4>
                  {ticketSuccess && (
                    <div style={{ background: '#d1fae5', border: '1px solid #10B981', color: '#065f46', padding: '0.7rem 1rem', borderRadius: 8, fontSize: '0.8rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      ✓ Ticket submitted! Our support team will respond within 24 hours.
                    </div>
                  )}
                  <form onSubmit={handleSubmitTicket} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <div className="settings-fields-grid" style={{ gap: '0.75rem' }}>
                      <div className="settings-field-group">
                        <label className="settings-label">Category</label>
                        <select className="settings-select" value={ticketCategory} onChange={e => setTicketCategory(e.target.value)}>
                          <option>Technical Issue</option>
                          <option>Account Access</option>
                          <option>Data Export</option>
                          <option>Feature Request</option>
                          <option>Billing</option>
                          <option>Other</option>
                        </select>
                      </div>
                      <div className="settings-field-group">
                        <label className="settings-label">Priority</label>
                        <select className="settings-select">
                          <option>Low</option>
                          <option>Medium</option>
                          <option>High</option>
                          <option>Critical</option>
                        </select>
                      </div>
                    </div>
                    <div className="settings-field-group" style={{ gridColumn: 'span 2' }}>
                      <label className="settings-label">Subject</label>
                      <input type="text" required className="settings-input" placeholder="Brief description of your issue" value={ticketSubject} onChange={e => setTicketSubject(e.target.value)} />
                    </div>
                    <div className="settings-field-group">
                      <label className="settings-label">Describe your issue</label>
                      <textarea required className="settings-input" rows={4} style={{ resize: 'vertical' }} placeholder="Please describe the problem in detail including steps to reproduce..." value={ticketMessage} onChange={e => setTicketMessage(e.target.value)} />
                    </div>
                    <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                      <button type="submit" className="btn-save-settings">Submit Ticket</button>
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>We typically respond within 24 hours on business days.</span>
                    </div>
                  </form>
                </div>
              )}



              {activeMenu === 'system' && (
                <div>
                  <div className="settings-form-header">
                    <div>
                      <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800 }}>System Configuration</h3>
                      <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>Configure database connections and platform endpoints.</span>
                    </div>
                    <button className="btn-save-settings" onClick={handleSave}>Apply Config</button>
                  </div>

                  <h4 className="settings-section-title">MySQL Database Config</h4>
                  <div className="settings-fields-grid" style={{ marginBottom: '1.5rem' }}>
                    <div className="settings-field-group" style={{ gridColumn: 'span 2' }}>
                      <label className="settings-label">Connection String</label>
                      <input type="text" className="settings-input" defaultValue="mysql://root:***@127.0.0.1:3306/talentbridge_db" readOnly />
                    </div>
                    <div className="settings-field-group">
                      <label className="settings-label">Server Port</label>
                      <input type="text" className="settings-input" defaultValue="5001" readOnly />
                    </div>
                    <div className="settings-field-group">
                      <label className="settings-label">API Rate Limits (req/min)</label>
                      <input type="text" className="settings-input" defaultValue="150" />
                    </div>
                  </div>

                  <h4 className="settings-section-title">Maintenance Mode</h4>
                  <div className="settings-toggle-row" style={{ border: '1px solid var(--border)', borderRadius: 10, padding: '0.85rem' }}>
                    <div className="settings-toggle-info">
                      <span className="settings-toggle-lbl" style={{ fontWeight: 700 }}>Enable Maintenance Banner</span>
                      <span className="settings-toggle-desc">Show offline maintenance warning header to active users.</span>
                    </div>
                    <label className="switch">
                      <input type="checkbox" />
                      <span className="slider" />
                    </label>
                  </div>
                </div>
              )}

            </div>

            {/* RIGHT COLUMN: Account Summary & security settings */}
            <div className="settings-right-panel">
              {/* Account Summary */}
              <div className="settings-right-card">
                <h4 className="settings-right-title">Account Summary</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem', marginBottom: '1rem' }}>
                  <div className="right-detail-row">
                    <span className="right-detail-lbl">Account Type</span>
                    <span className="right-detail-val" style={{ color: '#2563EB' }}>Premium</span>
                  </div>
                  <div className="right-detail-row">
                    <span className="right-detail-lbl">Member Since</span>
                    <span className="right-detail-val">15 Jan 2024</span>
                  </div>
                  <div className="right-detail-row">
                    <span className="right-detail-lbl">Last Login</span>
                    <span className="right-detail-val">15 May 2025, 10:30 AM</span>
                  </div>
                  <div className="right-detail-row">
                    <span className="right-detail-lbl">Account Status</span>
                    <span className="right-detail-val" style={{ color: '#10B981', background: '#d1fae5', padding: '0.15rem 0.55rem', borderRadius: 20, fontSize: '0.67rem' }}>Active</span>
                  </div>
                </div>
                <button className="btn-notif-secondary" style={{ width: '100%' }} onClick={() => alert('Opening account billing...')}>View Account Details →</button>
              </div>

              {/* Security Settings */}
              <div className="settings-right-card">
                <h4 className="settings-right-title">Security Settings</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                  <div className="right-detail-row">
                    <span className="right-detail-lbl">Password</span>
                    <span className="right-detail-val" style={{ color: '#2563EB', cursor: 'pointer' }} onClick={() => alert('Change password modal opened...')}>Change</span>
                  </div>
                  <div className="right-detail-row">
                    <span className="right-detail-lbl">Two-Factor Auth</span>
                    <span className="right-detail-val" style={{ color: '#10B981' }}>Enabled</span>
                  </div>
                  <div className="right-detail-row">
                    <span className="right-detail-lbl">Login Sessions</span>
                    <span className="right-detail-val" style={{ color: '#2563EB', cursor: 'pointer' }} onClick={() => alert('Active sessions list...')}>3 Active</span>
                  </div>
                  <div className="right-detail-row">
                    <span className="right-detail-lbl">Security Questions</span>
                    <span className="right-detail-val" style={{ color: '#2563EB', cursor: 'pointer' }} onClick={() => alert('Configuring questions...')}>Manage</span>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="settings-right-card">
                <h4 className="settings-right-title">Quick Actions</h4>
                <div className="settings-action-grid">
                  <div className="settings-action-card" onClick={() => alert('Exporting settings metadata...')}>
                    <FiDownload className="settings-action-icon" />
                    <span className="settings-action-text">Export Data</span>
                  </div>
                  <div className="settings-action-card" onClick={() => alert('Changing password...')}>
                    <FiLock className="settings-action-icon" />
                    <span className="settings-action-text">Change Pass</span>
                  </div>
                  <div className="settings-action-card" onClick={() => alert('Deactivating...')}>
                    <FiXOctagon className="settings-action-icon" style={{ color: '#F59E0B' }} />
                    <span className="settings-action-text" style={{ color: '#92400e' }}>Deactivate</span>
                  </div>
                  <div className="settings-action-card" onClick={() => alert('Deleting...')}>
                    <FiAlertOctagon className="settings-action-icon" style={{ color: '#EF4444' }} />
                    <span className="settings-action-text" style={{ color: '#991b1b' }}>Delete</span>
                  </div>
                </div>
              </div>

              {/* Storage Card */}
              <div className="settings-right-card">
                <h4 className="settings-right-title">Storage Usage</h4>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>1.25 GB of 10 GB Used</div>
                <div className="settings-storage-bar-track"><div className="settings-storage-bar-fill" style={{ width: '12.5%' }} /></div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginTop: '0.75rem', fontSize: '0.75rem' }}>
                  <div style={{ display: 'flex', justifyItems: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)', flex: 1 }}>Documents</span>
                    <strong style={{ textAlign: 'right' }}>780 MB</strong>
                  </div>
                  <div style={{ display: 'flex', justifyItems: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)', flex: 1 }}>Reports</span>
                    <strong style={{ textAlign: 'right' }}>130 MB</strong>
                  </div>
                </div>
                <button className="btn-notif-secondary" style={{ width: '100%', marginTop: '1rem' }} onClick={() => alert('Opening storage manager...')}>Manage Storage →</button>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
