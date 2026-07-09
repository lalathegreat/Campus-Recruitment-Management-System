import React, { useState, useEffect, useRef } from 'react';
import {
  FiSearch, FiBell, FiMessageSquare, FiMoon, FiSun,
  FiChevronDown, FiMail, FiCalendar, FiChevronLeft,
  FiMessageCircle, FiLinkedin, FiGithub, FiGlobe, FiDownload,
  FiEye, FiTrendingUp, FiActivity, FiBriefcase
} from 'react-icons/fi';
import Sidebar from '../components/Sidebar';
import '../components/Dashboard.css';
import '../components/StudentProfile.css';

/* ═══ SAMPLE PROFILE DATA ══════════════════════════════════ */
const CHECKLIST_ITEMS = [
  { label: 'Personal Information', pct: 15 },
  { label: 'Education Details',   pct: 20 },
  { label: 'Skills & Certifications', pct: 15 },
  { label: 'Experience',          pct: 15 },
  { label: 'Projects',            pct: 15 },
  { label: 'Resume',              pct: 8 },
  { label: 'Profile Photo',       pct: 4 }
];

const SKILL_BARS = [
  { label: 'React.js',   val: 90, color: '#6D28D9' },
  { label: 'Node.js',    val: 85, color: '#2563EB' },
  { label: 'JavaScript', val: 95, color: '#10B981' },
  { label: 'Python',     val: 80, color: '#F59E0B' },
  { label: 'MongoDB',    val: 75, color: '#EF4444' },
  { label: 'SQL',        val: 85, color: '#8B5CF6' }
];

const EDUCATION_ROWS = [
  { degree: 'B.E. Computer Science Engineering', inst: 'VTU, Belagavi', score: 'CGPA: 8.56 / 10', years: '2021 – 2025' },
  { degree: 'Higher Secondary (12th)',          inst: 'Kendriya Vidyalaya, Bangalore', score: 'Percentage: 92.4%', years: '2019 – 2021' },
  { degree: 'Secondary (10th)',                 inst: 'Kendriya Vidyalaya, Bangalore', score: 'CGPA: 9.6 / 10', years: '2018 – 2019' },
];

const EXPERIENCE_BULLETS = [
  'Developed responsive web applications using React.js and Node.js',
  'Collaborated with team of 5 developers on client projects',
  'Implemented RESTful APIs and integrated databases'
];

const ACHIEVEMENTS = [
  { title: 'Google Kick Start 2024', desc: 'Ranked in top 10%', icon: '🏆', bg: '#fef3c7' },
  { title: 'Smart India Hackathon 2023', desc: 'Winner', icon: '💻', bg: '#d1fae5' },
  { title: 'Dean\'s List', desc: 'Academic Excellence 2023', icon: '🎓', bg: '#ede9fe' },
  { title: 'Best Project Award', desc: 'College Tech Fest 2023', icon: '⭐', bg: '#dbeafe' }
];

const ACTIVITIES = [
  { text: 'Applied for Software Engineer role at Google', time: '2 hours ago', color: '#2563EB' },
  { text: 'Interview scheduled with Microsoft', time: '1 day ago', color: '#6D28D9' },
  { text: 'Profile viewed by Amazon', time: '2 days ago', color: '#10B981' },
  { text: 'New job recommendation available', time: '3 days ago', color: '#F59E0B' },
  { text: 'Resume updated', time: '5 days ago', color: '#EF4444' }
];

const DOCUMENTS = [
  { name: 'Resume_Rahul_Sharma.pdf', size: '482 KB', date: '10 May 2025' },
  { name: 'Academic_Transcripts.pdf', size: '1.2 MB', date: '10 May 2025' },
  { name: 'Aadhaar_Card.pdf', size: '908 KB', date: '08 May 2025' },
  { name: 'Certificates.zip', size: '2.4 MB', date: '07 May 2025' }
];

/* ═══ HELPERS ════════════════════════════════════════════════ */
function AnimNum({ target }) {
  const [d, setD] = useState('0');
  useEffect(() => {
    const raw = target.toString().replace(/[^0-9.]/g, '');
    const num = parseFloat(raw);
    if (isNaN(num)) { setD(target); return; }
    let cur = 0; const steps = 28; const inc = num / steps;
    const t = setInterval(() => {
      cur += inc;
      if (cur >= num) { clearInterval(t); setD(target); }
      else setD(Math.floor(cur).toLocaleString());
    }, 600 / steps);
    return () => clearInterval(t);
  }, [target]);
  return <>{d}</>;
}

/* ═══ MAIN PAGE ═══════════════════════════════════════════ */
export default function StudentProfileDashboard() {
  const [activeTab,    setActiveTab]    = useState('students');
  const [theme,        setTheme]        = useState('light');
  const [search,       setSearch]       = useState('');
  const [subTab,       setSubTab]       = useState('Overview');

  // Interactive Checklist completeness state
  const [completedItems, setCompletedItems] = useState([0, 1, 3, 4, 5, 6]); // All except index 2 (Skills)
  
  const totalCompleteness = completedItems.reduce((acc, curr) => acc + CHECKLIST_ITEMS[curr].pct, 0);

  const toggleChecklistItem = index => {
    if (completedItems.includes(index)) {
      setCompletedItems(completedItems.filter(i => i !== index));
    } else {
      setCompletedItems([...completedItems, index]);
    }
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
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>Student Profile</h2>
              <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>View and manage student information and placement details.</span>
            </div>
          </div>
          <div className="top-navbar-search" style={{ maxWidth: 340 }}>
            <span className="search-icon"><FiSearch /></span>
            <input type="text" placeholder="Search students, skills, companies..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button className="btn-back-students" onClick={() => window.history.back()}>
              <FiChevronLeft size={14}/> Back to Students
            </button>
            <button className="btn-message-student" onClick={() => alert('Message chat initialized...')}>
              <FiMessageCircle size={14}/> Message Student
            </button>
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
          
          {/* Student Profile Layout */}
          <div className="student-profile-layout">
            
            {/* LEFT MAIN AREA */}
            <div>
              {/* Profile details header card */}
              <div className="student-hdr-card">
                <div className="student-hdr-left">
                  <div className="student-hdr-avatar">
                    RS
                    <span className="student-hdr-online-dot" />
                  </div>
                  <strong style={{ fontSize: '1.15rem', color: 'var(--text-main)', display: 'block' }}>
                    Rahul Sharma
                    <span className="student-badge-verified">Verified</span>
                  </strong>
                  <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontWeight: 600, marginTop: '0.15rem' }}>Computer Science Engineering</span>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.1rem' }}>Final Year · 2025 Passout</span>

                  <div className="student-social-links">
                    <FiLinkedin className="student-social-icon" onClick={() => alert('LinkedIn...')} />
                    <FiGithub className="student-social-icon" onClick={() => alert('GitHub...')} />
                    <FiGlobe className="student-social-icon" onClick={() => alert('Portfolio...')} />
                  </div>
                </div>

                <div style={{ flex: 1 }}>
                  <div className="student-hdr-grid">
                    {[
                      ['Student ID', 'STU2021001'], ['CGPA', '8.56 / 10'],
                      ['Roll Number', '21CS1001'], ['Current Status', 'Actively Looking'],
                      ['Date of Birth', '15 May 2002'], ['Availability', 'Full Time'],
                      ['Gender', 'Male'], ['Notice Period', '15 Days']
                    ].map(([lbl, val]) => (
                      <div className="student-grid-item" key={lbl}>
                        <span className="student-grid-lbl">{lbl}</span>
                        <span className="student-grid-val">{val}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ marginTop: '1.25rem', fontSize: '0.74rem', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    <div>✉ rahul.sharma@email.com</div>
                    <div>📞 +91 98765 43210</div>
                    <div>📍 Bangalore, Karnataka</div>
                  </div>
                </div>
              </div>

              {/* Profile Navigation Tabs */}
              <div className="profile-tabs-bar">
                {['Overview', 'Education', 'Experience', 'Skills', 'Projects', 'Certifications', 'Applications', 'Interviews', 'Activity'].map(tab => (
                  <button key={tab} className={`profile-tab-btn ${subTab === tab ? 'active' : ''}`} onClick={() => setSubTab(tab)}>
                    {tab}
                  </button>
                ))}
              </div>

              {/* OVERVIEW CONTENT VIEW */}
              {subTab === 'Overview' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  
                  {/* About & Skills Grid */}
                  <div className="profile-section-grid">
                    
                    {/* About card */}
                    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
                      <h3 style={{ fontSize: '0.92rem', fontWeight: 700, marginBottom: '0.85rem' }}>About Me</h3>
                      <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-muted)', lineHeight: 1.45, marginBottom: '1.1rem' }}>
                        Motivated and detail-oriented Computer Science Engineering student with a strong foundation in full-stack development, data structures, and problem-solving. Passionate about building scalable web applications and learning new technologies.
                      </p>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.75rem' }}>
                        <div style={{ display: 'flex', justifyItems: 'space-between' }}>
                          <span style={{ color: 'var(--text-muted)', flex: 1 }}>Languages</span>
                          <strong style={{ textAlign: 'right' }}>English, Hindi</strong>
                        </div>
                        <div style={{ display: 'flex', justifyItems: 'space-between' }}>
                          <span style={{ color: 'var(--text-muted)', flex: 1 }}>Nationality</span>
                          <strong style={{ textAlign: 'right' }}>Indian</strong>
                        </div>
                        <div style={{ display: 'flex', justifyItems: 'space-between' }}>
                          <span style={{ color: 'var(--text-muted)', flex: 1 }}>Blood Group</span>
                          <strong style={{ textAlign: 'right' }}>O+</strong>
                        </div>
                      </div>
                    </div>

                    {/* Skills card */}
                    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                        <h3 style={{ fontSize: '0.92rem', fontWeight: 700 }}>Skills</h3>
                        <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.55rem 1.25rem', marginBottom: '1rem' }}>
                        {SKILL_BARS.map(s => (
                          <div key={s.label}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', fontWeight: 600, marginBottom: '0.2rem' }}>
                              <span>{s.label}</span>
                              <span style={{ color: 'var(--text-muted)' }}>{s.val}%</span>
                            </div>
                            <div style={{ height: 5, background: '#e2e8f0', borderRadius: 3, overflow: 'hidden' }}>
                              <div style={{ height: '100%', background: s.color, width: `${s.val}%` }} />
                            </div>
                          </div>
                        ))}
                      </div>
                      <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                        {['HTML', 'CSS', 'Git', 'AWS', 'Docker'].map(t => (
                          <span key={t} style={{ background: '#f1f5f9', color: 'var(--text-muted)', fontSize: '0.7rem', padding: '0.2rem 0.65rem', borderRadius: 4, fontWeight: 700 }}>{t}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Education & Experience Grid */}
                  <div className="profile-section-grid">
                    
                    {/* Education timeline */}
                    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <h3 style={{ fontSize: '0.92rem', fontWeight: 700 }}>Education</h3>
                        <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
                      </div>
                      <div className="education-timeline">
                        {EDUCATION_ROWS.map((r, i) => (
                          <div className="timeline-row" key={i}>
                            <span className="timeline-dot" />
                            <div className="timeline-meta">
                              <strong style={{ fontSize: '0.8rem' }}>{r.degree}</strong>
                              <span style={{ color: 'var(--text-muted)' }}>{r.years}</span>
                            </div>
                            <p style={{ margin: 0, fontSize: '0.7rem', color: 'var(--text-muted)' }}>{r.inst}</p>
                            <p style={{ margin: '0.15rem 0 0', fontSize: '0.74rem', fontWeight: 700, color: '#2563EB' }}>{r.score}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Experience card */}
                    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <h3 style={{ fontSize: '0.92rem', fontWeight: 700 }}>Experience</h3>
                        <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All →</a>
                      </div>
                      <div style={{ border: '1px solid var(--border)', borderRadius: 10, padding: '0.85rem', background: '#f8fafc', position: 'relative' }}>
                        <span style={{ position: 'absolute', right: '0.85rem', top: '0.85rem', background: '#d1fae5', color: '#065f46', fontSize: '0.67rem', fontWeight: 700, padding: '0.15rem 0.5rem', borderRadius: 4 }}>Internship</span>
                        <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center' }}>
                          <span style={{ fontSize: '1.3rem' }}><FiBriefcase /></span>
                          <div>
                            <strong style={{ fontSize: '0.8rem', display: 'block' }}>Web Development Intern</strong>
                            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Tech Solutions Inc.</span>
                          </div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.68rem', color: 'var(--text-muted)', margin: '0.65rem 0' }}>
                          <span>Jan 2024 – Apr 2024</span>
                          <span>Bangalore, Karnataka</span>
                        </div>
                        <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.72rem', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                          {EXPERIENCE_BULLETS.map((b, i) => <li key={i}>{b}</li>)}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Skills, Achievements & Activities Grid */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1.3fr 1.4fr', gap: '1.5rem' }}>
                    {/* Top Skills */}
                    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <h3 style={{ fontSize: '0.92rem', fontWeight: 700 }}>Top Skills</h3>
                        <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                        {SKILL_BARS.slice(0, 5).map(s => (
                          <div key={s.label}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', fontWeight: 600, marginBottom: '0.2rem' }}>
                              <span>{s.label}</span>
                              <span style={{ color: 'var(--text-muted)' }}>{s.val}%</span>
                            </div>
                            <div style={{ height: 6, background: '#e2e8f0', borderRadius: 3, overflow: 'hidden' }}>
                              <div style={{ height: '100%', background: '#6D28D9', width: `${s.val}%` }} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Achievements */}
                    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                        <h3 style={{ fontSize: '0.92rem', fontWeight: 700 }}>Achievements</h3>
                        <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
                      </div>
                      {ACHIEVEMENTS.map((a, i) => (
                        <div className="ach-row" key={i}>
                          <div className="ach-icon-box" style={{ background: a.bg }}>{a.icon}</div>
                          <div>
                            <strong style={{ fontSize: '0.78rem', display: 'block', color: 'var(--text-main)' }}>{a.title}</strong>
                            <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>{a.desc}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Recent Activity timeline */}
                    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <h3 style={{ fontSize: '0.92rem', fontWeight: 700 }}>Recent Activity</h3>
                        <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
                      </div>
                      <div className="activity-timeline">
                        {ACTIVITIES.map((a, i) => (
                          <div className="timeline-row" key={i}>
                            <span className="timeline-dot purple" />
                            <div className="timeline-meta">
                              <span style={{ fontSize: '0.74rem', color: 'var(--text-main)', fontWeight: 600 }}>{a.text}</span>
                            </div>
                            <span style={{ fontSize: '0.66rem', color: 'var(--text-muted)' }}>{a.time}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                </div>
              )}

              {subTab === 'Education' && (
                <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.25rem', alignItems: 'center' }}>
                    <h3 style={{ fontSize: '0.92rem', fontWeight: 700 }}>Education Details</h3>
                    <button className="btn-add-alumni" style={{ padding: '0.3rem 0.75rem', fontSize: '0.72rem' }} onClick={() => alert('Add education modal opened!')}>+ Add Education</button>
                  </div>
                  <div className="education-timeline">
                    {EDUCATION_ROWS.map((r, i) => (
                      <div className="timeline-row" key={i} style={{ borderBottom: '1px solid #f1f5f9', paddingBottom: '0.85rem', marginBottom: '0.85rem' }}>
                        <span className="timeline-dot" />
                        <div className="timeline-meta" style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <strong style={{ fontSize: '0.82rem' }}>{r.degree}</strong>
                          <span style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>{r.years}</span>
                        </div>
                        <p style={{ margin: '0.2rem 0', fontSize: '0.76rem', color: 'var(--text-muted)' }}>{r.inst}</p>
                        <p style={{ margin: '0.15rem 0 0', fontSize: '0.76rem', fontWeight: 700, color: '#2563EB' }}>{r.score}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {subTab === 'Experience' && (
                <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.25rem', alignItems: 'center' }}>
                    <h3 style={{ fontSize: '0.92rem', fontWeight: 700 }}>Work Experience</h3>
                    <button className="btn-add-alumni" style={{ padding: '0.3rem 0.75rem', fontSize: '0.72rem' }} onClick={() => alert('Add experience modal opened!')}>+ Add Experience</button>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ border: '1px solid var(--border)', borderRadius: 10, padding: '0.85rem', background: '#f8fafc', position: 'relative' }}>
                      <span style={{ position: 'absolute', right: '0.85rem', top: '0.85rem', background: '#d1fae5', color: '#065f46', fontSize: '0.67rem', fontWeight: 700, padding: '0.15rem 0.5rem', borderRadius: 4 }}>Internship</span>
                      <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center' }}>
                        <span style={{ fontSize: '1.3rem' }}><FiBriefcase /></span>
                        <div>
                          <strong style={{ fontSize: '0.82rem', display: 'block' }}>Web Development Intern</strong>
                          <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Tech Solutions Inc.</span>
                        </div>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', margin: '0.65rem 0' }}>
                        <span>Jan 2024 – Apr 2024</span>
                        <span>Bangalore, Karnataka</span>
                      </div>
                      <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.74rem', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                        {EXPERIENCE_BULLETS.map((b, i) => <li key={i}>{b}</li>)}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {subTab === 'Skills' && (
                <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.25rem', alignItems: 'center' }}>
                    <h3 style={{ fontSize: '0.92rem', fontWeight: 700 }}>Technical Skills</h3>
                    <button className="btn-add-alumni" style={{ padding: '0.3rem 0.75rem', fontSize: '0.72rem' }} onClick={() => alert('Add skill modal opened!')}>+ Add Skill</button>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem 1.5rem', marginBottom: '1.25rem' }}>
                    {SKILL_BARS.map(s => (
                      <div key={s.label}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                          <span>{s.label}</span>
                          <span style={{ color: 'var(--text-muted)' }}>{s.val}%</span>
                        </div>
                        <div style={{ height: 6, background: '#e2e8f0', borderRadius: 3, overflow: 'hidden' }}>
                          <div style={{ height: '100%', background: s.color, width: `${s.val}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                  <h4 style={{ fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.55rem' }}>Additional Skills</h4>
                  <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                    {['HTML', 'CSS', 'Git', 'AWS', 'Docker', 'REST APIs', 'Data Structures', 'Algorithmic Thinking'].map(t => (
                      <span key={t} style={{ background: '#f1f5f9', color: 'var(--text-muted)', fontSize: '0.72rem', padding: '0.22rem 0.75rem', borderRadius: 4, fontWeight: 700 }}>{t}</span>
                    ))}
                  </div>
                </div>
              )}

              {subTab === 'Projects' && (
                <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.25rem', alignItems: 'center' }}>
                    <h3 style={{ fontSize: '0.92rem', fontWeight: 700 }}>Personal & Academic Projects</h3>
                    <button className="btn-add-alumni" style={{ padding: '0.3rem 0.75rem', fontSize: '0.72rem' }} onClick={() => alert('Add project modal opened!')}>+ Add Project</button>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
                    {[
                      { title: 'AI-Powered Placement Predictor', tech: 'React, Flask, Python, MySQL', desc: 'Predict placement probability for engineering students based on historical trends, CGPA, and coding scores.' },
                      { title: 'TalentBridge SaaS Dashboard', tech: 'React.js, Node.js, Express, Chart.js', desc: 'Enterprise portal with student portfolio verifications, recruiter interfaces, and live metrics visualization.' }
                    ].map((p, i) => (
                      <div key={i} style={{ border: '1px solid var(--border)', borderRadius: 10, padding: '0.85rem', background: '#f8fafc' }}>
                        <strong style={{ fontSize: '0.82rem', display: 'block', marginBottom: '0.2rem', color: '#6D28D9' }}>{p.title}</strong>
                        <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.45rem' }}>Tech: <strong>{p.tech}</strong></span>
                        <p style={{ margin: 0, fontSize: '0.74rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>{p.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {subTab === 'Certifications' && (
                <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.25rem', alignItems: 'center' }}>
                    <h3 style={{ fontSize: '0.92rem', fontWeight: 700 }}>Certifications</h3>
                    <button className="btn-add-alumni" style={{ padding: '0.3rem 0.75rem', fontSize: '0.72rem' }} onClick={() => alert('Add certification modal opened!')}>+ Add Certificate</button>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    {[
                      { name: 'AWS Certified Developer - Associate', issuer: 'Amazon Web Services', date: 'Nov 2024', status: 'Active' },
                      { name: 'React Developer Professional Certificate', issuer: 'Meta (Coursera)', date: 'June 2023', status: 'Completed' }
                    ].map((c, i) => (
                      <div key={i} style={{ border: '1px solid var(--border)', borderRadius: 10, padding: '0.85rem', background: '#f8fafc', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <strong style={{ fontSize: '0.8rem', display: 'block' }}>{c.name}</strong>
                          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{c.issuer} • Issued {c.date}</span>
                        </div>
                        <span className="as-completed" style={{ fontSize: '0.67rem', padding: '0.15rem 0.45rem' }}>{c.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {subTab === 'Applications' && (
                <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
                  <div style={{ padding: '.9rem 1.25rem', borderBottom: '1px solid var(--border)' }}>
                    <h3 style={{ fontSize: '.92rem', fontWeight: 700 }}>Job Applications</h3>
                  </div>
                  <div style={{ overflowX: 'auto' }}>
                    <table className="assess-table" style={{ border: 'none' }}>
                      <thead><tr>
                        <th>Company</th><th>Job Role</th><th>Package</th><th>Applied Date</th><th>Status</th>
                      </tr></thead>
                      <tbody>
                        <tr><td>Google</td><td>Software Engineer</td><td>28 LPA</td><td>12 May 2025</td><td><span className="as-scheduled">Under Review</span></td></tr>
                        <tr><td>Microsoft</td><td>Data Analyst</td><td>16.5 LPA</td><td>11 May 2025</td><td><span className="as-completed">Shortlisted</span></td></tr>
                        <tr><td>Amazon</td><td>SDE Intern</td><td>12 LPA</td><td>10 May 2025</td><td><span className="as-draft">Rejected</span></td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {subTab === 'Interviews' && (
                <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
                  <h3 style={{ fontSize: '0.92rem', fontWeight: 700, marginBottom: '1rem' }}>Interview Schedules</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {[
                      { company: 'Google', date: '22 May 2025', time: '02:00 PM', type: 'Technical Round 2' },
                      { company: 'Microsoft', date: '20 May 2025', time: '11:30 AM', type: 'HR Round' }
                    ].map((iv, i) => (
                      <div key={i} style={{ border: '1px solid var(--border)', borderRadius: 10, padding: '0.85rem', background: '#f8fafc', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <strong style={{ fontSize: '0.8rem', display: 'block' }}>{iv.company}</strong>
                          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{iv.type}</span>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <span style={{ fontSize: '0.74rem', fontWeight: 700, display: 'block' }}>{iv.date}</span>
                          <span style={{ fontSize: '0.67rem', color: 'var(--text-muted)' }}>{iv.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {subTab === 'Activity' && (
                <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
                  <h3 style={{ fontSize: '0.92rem', fontWeight: 700, marginBottom: '1rem' }}>Student Activity Logs</h3>
                  <div className="activity-timeline">
                    {ACTIVITIES.map((a, i) => (
                      <div className="timeline-row" key={i}>
                        <span className="timeline-dot purple" />
                        <div className="timeline-meta">
                          <span style={{ fontSize: '0.78rem', color: 'var(--text-main)', fontWeight: 600 }}>{a.text}</span>
                        </div>
                        <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>{a.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT SIDEBAR PANEL */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              
              {/* Profile Completeness Card */}
              <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
                <h3 style={{ fontSize: '0.92rem', fontWeight: 700, marginBottom: '1rem' }}>Profile Completeness</h3>
                <div className="completeness-circle-wrap">
                  <div style={{ width: 64, height: 64, position: 'relative' }}>
                    <svg className="completeness-circle-svg" width="64" height="64" viewBox="0 0 64 64">
                      <circle className="completeness-track" cx="32" cy="32" r="28" strokeWidth="6" />
                      <circle className="completeness-fill" cx="32" cy="32" r="28" strokeWidth="6"
                        strokeDasharray={`${2 * Math.PI * 28}`}
                        strokeDashoffset={`${2 * Math.PI * 28 * (1 - totalCompleteness / 100)}`} />
                    </svg>
                    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.95rem', fontWeight: 800 }}>
                      {totalCompleteness}%
                    </div>
                  </div>
                  <div>
                    <strong style={{ fontSize: '0.8rem', color: '#10B981', display: 'block' }}>{totalCompleteness >= 90 ? 'Excellent' : 'Good'}</strong>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Keep it up!</span>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem', marginBottom: '1.1rem' }}>
                  {CHECKLIST_ITEMS.map((item, i) => (
                    <div className="completeness-item" key={i}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                        <input type="checkbox" checked={completedItems.includes(i)} onChange={() => toggleChecklistItem(i)} style={{ cursor: 'pointer' }} />
                        <span style={{ textDecoration: completedItems.includes(i) ? 'line-through' : 'none', color: completedItems.includes(i) ? 'var(--text-muted)' : 'var(--text-main)' }}>{item.label}</span>
                      </div>
                      <span style={{ fontWeight: 700, color: 'var(--text-muted)' }}>{item.pct}%</span>
                    </div>
                  ))}
                </div>
                <button className="btn-notif-secondary" style={{ width: '100%', borderColor: '#6D28D9', color: '#6D28D9', fontWeight: 700 }} onClick={() => alert('Redirecting to edit profile forms...')}>Improve Profile</button>
              </div>

              {/* Documents Card */}
              <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                  <h3 style={{ fontSize: '0.92rem', fontWeight: 700 }}>Documents</h3>
                  <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
                </div>
                {DOCUMENTS.map((doc, i) => (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.55rem 0', borderBottom: '1px solid #f1f5f9' }} key={i}>
                    <span style={{ fontSize: '1.15rem' }}>📄</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <span style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{doc.name}</span>
                      <span style={{ fontSize: '0.66rem', color: 'var(--text-muted)' }}>{doc.size} • {doc.date}</span>
                    </div>
                    <FiDownload size={13} style={{ cursor: 'pointer', color: 'var(--text-muted)' }} onClick={() => alert(`Downloading ${doc.name}...`)} />
                  </div>
                ))}
              </div>

              {/* Placement Insights */}
              <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
                <h3 style={{ fontSize: '0.92rem', fontWeight: 700, marginBottom: '0.85rem' }}>Placement Insights</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', marginBottom: '1.1rem' }}>
                  {[
                    ['Expected Package', '₹12.5 LPA'],
                    ['Highest Package', '₹28.0 LPA'],
                    ['Average Package', '₹8.2 LPA'],
                    ['Profile Views', '156'],
                    ['Applications', '24']
                  ].map(([lbl, val]) => (
                    <div style={{ display: 'flex', justifyItems: 'space-between', fontSize: '0.76rem', borderBottom: '1px solid #f8fafc', paddingBottom: '0.35rem' }} key={lbl}>
                      <span style={{ color: 'var(--text-muted)', flex: 1 }}>{lbl}</span>
                      <strong style={{ textAlign: 'right' }}>{val}</strong>
                    </div>
                  ))}
                </div>
                <button className="btn-notif-primary" onClick={() => alert('AI Placement Prediction is 82% placement probability.')}>View Placement Prediction</button>
              </div>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
