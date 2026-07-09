import React, { useState, useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';
import {
  FiSearch, FiBell, FiMessageSquare, FiMoon, FiSun,
  FiChevronDown, FiPlus, FiDownload, FiMoreVertical,
  FiBookOpen, FiActivity, FiBriefcase, FiCalendar, FiAward,
  FiChevronLeft, FiChevronRight, FiPlusSquare, FiCompass
} from 'react-icons/fi';
import Sidebar from '../components/Sidebar';
import '../components/Dashboard.css';
import '../components/Courses.css';

/* ═══ SAMPLE DATA ═══════════════════════════════════════════ */
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

const OVERVIEW_DATA = {
  created:     [15,22,20,28,25,32,30,38,35,42,40,48],
  enrollments: [120,150,140,180,160,210,195,240,225,270,250,290],
  completions: [40,55,50,70,60,85,75,98,90,110,102,125],
};

const CATEGORIES = {
  labels: ['Technical Skills', 'Soft Skills', 'Aptitude', 'Placement Prep', 'Others'],
  values: [52, 28, 18, 16, 14],
  colors: ['#2563EB', '#6D28D9', '#10B981', '#F59E0B', '#EF4444']
};

const TOP_RATED = [
  { rank: 1, name: 'Data Structures & Algorithms', rating: 4.8, students: 842, thumb: '💻' },
  { rank: 2, name: 'Full Stack Web Development',   rating: 4.7, students: 765, thumb: '🌐' },
  { rank: 3, name: 'Aptitude & Logical Reasoning',  rating: 4.6, students: 623, thumb: '🧠' },
  { rank: 4, name: 'Placement Preparation Mastery', rating: 4.6, students: 587, thumb: '🏆' },
  { rank: 5, name: 'Machine Learning Basics',      rating: 4.5, students: 512, thumb: '🤖' }
];

const INITIAL_POPULAR = [
  { name: 'Full Stack Web Development', inst: 'Neha Singh', enrolled: '2,345', pct: 72, color: '#2563EB' },
  { name: 'Data Structures & Algorithms', inst: 'Arjun Mehta', enrolled: '1,842', pct: 68, color: '#6D28D9' },
  { name: 'Aptitude & Logical Reasoning',  inst: 'Priya Patel', enrolled: '1,623', pct: 65, color: '#10B981' },
  { name: 'Python Programming Masterclass', inst: 'Vikram Singh', enrolled: '1,456', pct: 60, color: '#F59E0B' },
  { name: 'Communication Skills',          inst: 'Sneha Iyer', enrolled: '1,210', pct: 58, color: '#EF4444' }
];

const UPCOMING_CLASSES = [
  { name: 'Data Structures - Live Session', time: 'Today, 10:00 AM - 12:00 PM', type: 'Live', icon: '💻' },
  { name: 'Web Development Workshop',     time: '16 May 2025, 02:00 PM',        type: 'Upcoming', icon: '🌐' },
  { name: 'Aptitude Practice Session',    time: '17 May 2025, 11:00 AM',        type: 'Upcoming', icon: '🧠' },
  { name: 'Resume Building Workshop',     time: '18 May 2025, 03:00 PM',        type: 'Upcoming', icon: '📄' },
  { name: 'Mock Interview Session',       time: '20 May 2025, 10:00 AM',        type: 'Upcoming', icon: '🤝' }
];

const ACTIVITIES = [
  { text: 'New course "React.js Mastery" was published', by: 'by Neha Singh', time: '10:30 AM', color: '#6D28D9' },
  { text: '45 new students enrolled in "Full Stack Web Development"', by: 'by Admin', time: '09:15 AM', color: '#2563EB' },
  { text: 'Course "Machine Learning Basics" content updated', by: 'by Arjun Mehta', time: 'Yesterday', color: '#10B981' },
  { text: 'Student completed "Aptitude & Logical Reasoning"', by: 'by Priya Patel', time: 'Yesterday', color: '#F59E0B' },
  { text: 'New quiz added to "Data Structures & Algorithms"', by: 'by Arjun Mehta', time: '14 May 2025', color: '#EF4444' }
];

const INSTRUCTORS = [
  { name: 'Neha Singh',   spec: 'Full Stack Development',    courses: 8, students: '2,456', rating: 4.8 },
  { name: 'Arjun Mehta',  spec: 'Data Structures & Algos',   courses: 6, students: '1,892', rating: 4.7 },
  { name: 'Priya Patel',  spec: 'Aptitude & Reasoning',      courses: 5, students: '1,623', rating: 4.6 },
  { name: 'Vikram Singh', spec: 'Python Programming',        courses: 4, students: '1,456', rating: 4.6 },
  { name: 'Sneha Iyer',   spec: 'Soft Skills & Communication',courses: 3, students: '1,210', rating: 4.5 }
];

const QUICK_ACTIONS = [
  { icon: '📝', bg: '#ede9fe', title: 'Create New Course', desc: 'Add a new course' },
  { icon: '🗄', bg: '#dbeafe', title: 'Manage Categories', desc: 'Organize course categories' },
  { icon: '👥', bg: '#eff6ff', title: 'Add Instructor', desc: 'Invite new instructor' },
  { icon: '📈', bg: '#d1fae5', title: 'Course Analytics', desc: 'View detailed analytics' },
  { icon: '📤', bg: '#fee2e2', title: 'Bulk Upload Content', desc: 'Upload content in bulk' },
  { icon: '📋', bg: '#fce7f3', title: 'Certificate Templates', desc: 'Manage certificates' }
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

/* ═══ KPI CARD ════════════════════════════════════════════ */
function KPICard({ label, value, sub, positive = true, icon, iconBg }) {
  return (
    <div className="kpi-card-premium">
      <div className="kpi-card-header">
        <span className="kpi-title">{label}</span>
        <div style={{ width:36, height:36, borderRadius:9, background:iconBg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.1rem' }}>{icon}</div>
      </div>
      <div className="kpi-value-premium"><AnimNum target={value} /></div>
      <div style={{ fontSize:'.72rem', fontWeight:600, color: positive ? '#10B981' : '#EF4444', marginTop:'.15rem' }}>
        {positive ? '↑' : '↓'} {sub} vs last month
      </div>
    </div>
  );
}

/* ═══ COURSE OVERVIEW LINE CHART ══════════════════════════ */
function CourseOverviewChart() {
  const ref = useRef(null); const inst = useRef(null);
  const [range, setRange] = useState('This Year');
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type: 'line',
      data: {
        labels: MONTHS,
        datasets: [
          { label: 'Courses Created', data: OVERVIEW_DATA.created,     borderColor: '#6D28D9', backgroundColor: 'rgba(109,40,217,.08)', fill: true, tension: .4, borderWidth: 2, pointRadius: 3 },
          { label: 'Enrollments',    data: OVERVIEW_DATA.enrollments, borderColor: '#2563EB', backgroundColor: 'transparent', fill: false, tension: .4, borderWidth: 2, pointRadius: 3 },
          { label: 'Completions',    data: OVERVIEW_DATA.completions, borderColor: '#10B981', backgroundColor: 'transparent', fill: false, tension: .4, borderWidth: 2, pointRadius: 3 },
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { position: 'top', align: 'start', labels: { boxWidth: 10, padding: 12, font: { size: 11 } } } },
        scales: { y: { grid: { color: '#f1f5f9' }, max: 320 }, x: { grid: { display: false } } }
      }
    });
    return () => inst.current?.destroy();
  }, [range]);
  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '.85rem' }}>
        <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>Course Overview</h3>
        <select value={range} onChange={e => setRange(e.target.value)}
          style={{ padding: '.28rem .6rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '.73rem', fontWeight: 600, background: '#fff' }}>
          <option>This Year</option><option>Last Year</option>
        </select>
      </div>
      <div style={{ height: 210 }}><canvas ref={ref} /></div>
    </div>
  );
}

/* ═══ CATEGORIES DOUGHNUT CHART ═══════════════════════════ */
function CategoriesDoughnut() {
  const ref = useRef(null); const inst = useRef(null);
  const total = CATEGORIES.values.reduce((a, b) => a + b, 0);
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type: 'doughnut',
      data: { labels: CATEGORIES.labels, datasets: [{ data: CATEGORIES.values, backgroundColor: CATEGORIES.colors, borderWidth: 2, borderColor: '#fff' }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, cutout: '65%' }
    });
    return () => inst.current?.destroy();
  }, []);
  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)', height: '100%' }}>
      <h3 style={{ fontSize: '.95rem', fontWeight: 700, marginBottom: '1rem' }}>Courses by Category</h3>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <div style={{ width: 130, height: 130, position: 'relative', flexShrink: 0 }}>
          <canvas ref={ref} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
            <strong style={{ fontSize: '1.4rem' }}>{total}</strong>
            <span style={{ fontSize: '.6rem', color: 'var(--text-muted)' }}>Total Courses</span>
          </div>
        </div>
        <div style={{ flex: 1, fontSize: '.73rem', display: 'flex', flexDirection: 'column', gap: '.38rem' }}>
          {CATEGORIES.labels.map((l, i) => (
            <div key={l} style={{ display: 'flex', alignItems: 'center', gap: '.4rem' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: CATEGORIES.colors[i], flexShrink: 0 }} />
              <span style={{ flex: 1, color: 'var(--text-muted)' }}>{l}</span>
              <span style={{ fontWeight: 700 }}>{CATEGORIES.values[i]} ({((CATEGORIES.values[i]/total)*100).toFixed(1)}%)</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══ COURSE PROGRESS OVERVIEW GAUGE ══════════════════════ */
function CourseProgressGauge({ rate = 68 }) {
  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
      <h3 style={{ fontSize: '.95rem', fontWeight: 700, marginBottom: '.85rem' }}>Course Progress Overview</h3>
      <div style={{ textAlign: 'center' }}>
        <svg width="180" height="90" viewBox="0 0 180 90" style={{ overflow: 'visible', display: 'block', margin: '0 auto' }}>
          <path d="M 20 80 A 60 60 0 0 1 160 80" fill="none" stroke="#e2e8f0" strokeWidth="10" strokeLinecap="round" />
          <path d="M 20 80 A 60 60 0 0 1 160 80" fill="none" stroke="#2563EB" strokeWidth="10" strokeLinecap="round"
            strokeDasharray={`${(rate / 100) * 188} 188`} />
          <text x="90" y="70" textAnchor="middle" fontSize="20" fontWeight="800" fill="#0f172a">{rate}%</text>
          <text x="90" y="85" textAnchor="middle" fontSize="9" fontWeight="600" fill="#64748b">Average Progress</text>
        </svg>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', borderTop: '1px solid #f1f5f9', paddingTop: '0.65rem', marginTop: '0.65rem' }}>
        {[['Not Started', '12%', '#cbd5e1'], ['In Progress', '68%', '#2563eb'], ['Completed', '20%', '#10b981']].map(([lbl, val, col]) => (
          <div key={lbl} style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: col }} />
            <span style={{ color: 'var(--text-muted)' }}>{lbl}:</span>
            <strong>{val}</strong>
          </div>
        ))}
      </div>
      <div style={{ marginTop: '0.85rem', background: '#faf5ff', border: '1px solid #e9d5ff', borderRadius: 8, padding: '0.65rem', fontSize: '0.74rem', color: 'var(--text-main)' }}>
        ✨ <strong>Great Progress!</strong> Students are actively learning and completing courses.
      </div>
      <a href="#" style={{ fontSize: '.72rem', color: '#6D28D9', textDecoration: 'none', fontWeight: 700, display: 'block', marginTop: '0.85rem', textAlign: 'center' }}>View Detailed Analytics →</a>
    </div>
  );
}

/* ═══ CREATE COURSE MODAL ══════════════════════════════════ */
function CreateCourseModal({ isOpen, onClose, onCreate }) {
  const [name, setName] = useState('');
  const [inst, setInst] = useState('Neha Singh');
  const [cat,  setCat]  = useState('Technical Skills');

  const handleSubmit = e => {
    e.preventDefault();
    if (!name.trim()) return;
    onCreate({ name, inst, enrolled: '0', pct: 0, color: '#2563EB' });
    setName('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000 }}>
      <div style={{ background: '#fff', borderRadius: 12, padding: '1.5rem', width: 340, boxShadow: 'var(--shadow-lg)' }}>
        <h3 style={{ margin: '0 0 1rem', fontSize: '1rem', fontWeight: 800 }}>Create New Course</h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontSize: '0.74rem', fontWeight: 700 }}>Course Name</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. React.js Mastery"
              style={{ padding: '0.45rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '0.8rem', outline: 'none' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontSize: '0.74rem', fontWeight: 700 }}>Instructor</label>
            <select value={inst} onChange={e => setInst(e.target.value)}
              style={{ padding: '0.45rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '0.8rem', outline: 'none' }}>
              {INSTRUCTORS.map(i => <option key={i.name}>{i.name}</option>)}
            </select>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontSize: '0.74rem', fontWeight: 700 }}>Category</label>
            <select value={cat} onChange={e => setCat(e.target.value)}
              style={{ padding: '0.45rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '0.8rem', outline: 'none' }}>
              <option>Technical Skills</option><option>Soft Skills</option><option>Aptitude</option><option>Placement Prep</option>
            </select>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
            <button type="submit" className="btn-create-course" style={{ flex: 1, justifyContent: 'center' }}>Create</button>
            <button type="button" className="btn-export-report" style={{ flex: 1, justifyContent: 'center' }} onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ═══ NAVBAR ══════════════════════════════════════════════ */
function CRNavbar({ search, setSearch, theme, setTheme, onCreateClick }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="top-navbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <button style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', color: 'var(--text-muted)' }}>☰</button>
        <div>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>Courses Dashboard</h2>
          <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>Manage and monitor all courses, students and learning progress.</span>
        </div>
      </div>
      <div className="top-navbar-search" style={{ maxWidth: 340 }}>
        <span className="search-icon"><FiSearch /></span>
        <input type="text" placeholder="Search courses, students, topics, instructors..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <button className="btn-create-course" onClick={onCreateClick}><FiPlus size={14}/> Create New Course</button>
        <button className="btn-export-report" onClick={() => alert('Exporting report...')}><FiDownload size={14}/> Export Report</button>
        <div style={{ display: 'flex', gap: '1rem', fontSize: '1.15rem', color: 'var(--text-muted)', cursor: 'pointer', alignItems: 'center' }}>
          <span style={{ position: 'relative' }}>
            <FiBell />
            <span style={{ position: 'absolute', top: -6, right: -6, width: 15, height: 15, background: '#EF4444', borderRadius: '50%', display: 'flex', alignItems: 'center', justify: 'center', color: '#fff', fontSize: '0.6rem', fontWeight: 700 }}>15</span>
          </span>
          <span style={{ position: 'relative' }}>
            <FiMessageSquare />
            <span style={{ position: 'absolute', top: -6, right: -6, width: 15, height: 15, background: '#EF4444', borderRadius: '50%', display: 'flex', alignItems: 'center', justify: 'center', color: '#fff', fontSize: '0.6rem', fontWeight: 700 }}>7</span>
          </span>
          <span onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}>
            {theme === 'light' ? <FiMoon /> : <FiSun />}
          </span>
        </div>
        <div style={{ position: 'relative' }}>
          <div onClick={() => setOpen(!open)} style={{ display: 'flex', alignItems: 'center', gap: '.35rem', cursor: 'pointer' }}>
            <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#2563EB', color: '#fff', display: 'flex', alignItems: 'center', justify: 'center', fontWeight: 700, fontSize: '0.8rem' }}>AV</div>
            <FiChevronDown style={{ fontSize: '.85rem', color: 'var(--text-muted)' }} />
          </div>
          {open && (
            <div style={{ position: 'absolute', right: 0, top: '110%', width: 148, background: '#fff', border: '1px solid var(--border)', borderRadius: 6, boxShadow: 'var(--shadow-md)', zIndex: 1000, overflow: 'hidden' }}>
              <a href="#" style={{ display: 'block', padding: '.45rem 1rem', fontSize: '.78rem', color: 'var(--text-main)', textDecoration: 'none' }} onClick={() => setOpen(false)}>My Profile</a>
              <a href="/login" style={{ display: 'block', padding: '.45rem 1rem', fontSize: '.78rem', color: '#EF4444', textDecoration: 'none', borderTop: '1px solid var(--border)' }}>Log Out</a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

/* ═══ MAIN PAGE ═══════════════════════════════════════════ */
export default function CoursesDashboard() {
  const [activeTab,     setActiveTab]     = useState('courses');
  const [theme,         setTheme]         = useState('light');
  const [search,        setSearch]        = useState('');
  const [popularList,   setPopularList]   = useState(INITIAL_POPULAR);
  const [isModalOpen,   setIsModalOpen]   = useState(false);

  const totalCourses = popularList.length + 123; // Mocks
  const activeCount = popularList.length + 91;

  const kpis = [
    { label: 'Total Courses',        value: totalCourses, sub: '18.2%', positive: true, icon: '📚', iconBg: '#ede9fe' },
    { label: 'Active Courses',       value: activeCount,  sub: '14.7%', positive: true, icon: '🎓', iconBg: '#dbeafe' },
    { label: 'Total Students',       value: '4,842',      sub: '21.3%', positive: true, icon: '👥', iconBg: '#d1fae5' },
    { label: 'Course Completions',   value: '1,256',      sub: '15.8%', positive: true, icon: '🏆', iconBg: '#fef3c7' },
    { label: 'Average Rating',       value: '4.6 / 5',    sub: '0.35%', positive: true, icon: '⭐', iconBg: '#fce7f3' },
    { label: 'Total Learning Hours', value: '12,487',     sub: '19.6%', positive: true, icon: '⏱',  iconBg: '#cffafe' },
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f8fafc', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div style={{ flex: 1, marginLeft: '260px', display: 'flex', flexDirection: 'column' }}>
        <CRNavbar search={search} setSearch={setSearch} theme={theme} setTheme={setTheme} onCreateClick={() => setIsModalOpen(true)} />

        <div style={{ padding: '2rem', marginTop: '70px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

          {/* ROW 1 — KPIs */}
          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: '1rem' }}>
            {kpis.map((k, i) => <KPICard key={i} {...k} />)}
          </section>

          {/* ROW 2 — Course Overview | Category Doughnut | Top Rated ranked list */}
          <section className="courses-grid-three-col">
            <CourseOverviewChart />
            <CategoriesDoughnut />
            {/* Top Rated Ranking */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>Top Rated Courses</h3>
                <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
              </div>
              {TOP_RATED.map(r => (
                <div className="rank-course-row" key={r.rank}>
                  <span className="rank-course-num">{r.rank}</span>
                  <div className="rank-course-thumb">{r.thumb}</div>
                  <div style={{ flex: 1, minWidth: 0, marginLeft: '0.45rem' }}>
                    <strong style={{ fontSize: '0.77rem', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.name}</strong>
                    <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>⭐ {r.rating} • {r.students} students</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ROW 3 — Popular Courses list | Progress Semicircular Gauge | Upcoming calendar classes */}
          <section className="courses-grid-three-col">
            {/* Popular Courses */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', alignItems: 'center' }}>
                <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>Popular Courses</h3>
                <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
              </div>
              {popularList.map((c, i) => (
                <div className="pop-course-row" key={i}>
                  <div style={{ width: 28, height: 28, borderRadius: 6, background: '#ede9fe', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem' }}>📚</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <strong style={{ fontSize: '0.78rem', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.name}</strong>
                    <span style={{ fontSize: '0.67rem', color: 'var(--text-muted)' }}>{c.inst} • {c.enrolled} Enrolled</span>
                  </div>
                  <div style={{ width: 80, display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.67rem', fontWeight: 700 }}>
                      <span>Progress</span>
                      <span>{c.pct}%</span>
                    </div>
                    <div style={{ height: 4, background: '#e2e8f0', borderRadius: 2, overflow: 'hidden' }}>
                      <div style={{ height: '100%', background: c.color, width: `${c.pct}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <CourseProgressGauge rate={68} />

            {/* Upcoming calendar classes */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', alignItems: 'center' }}>
                <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>Upcoming Classes</h3>
                <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View Calendar</a>
              </div>
              {UPCOMING_CLASSES.map((c, i) => (
                <div className="cal-class-row" key={i}>
                  <div className="cal-icon-wrap">{c.icon}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <strong style={{ fontSize: '0.78rem', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.name}</strong>
                    <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)', display: 'block' }}>{c.time}</span>
                  </div>
                  <span className={c.type === 'Live' ? 'status-tag-live' : 'status-tag-up'}>{c.type}</span>
                </div>
              ))}
            </div>
          </section>

          {/* ROW 4 — Activities Timeline | Top Instructors Table | Quick Actions */}
          <section className="courses-grid-three-col">
            {/* Activities Timeline */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>Recent Course Activities</h3>
                <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
              </div>
              <div className="activity-timeline">
                {ACTIVITIES.map((a, i) => (
                  <div className="timeline-row" key={i}>
                    <span className="timeline-dot purple" />
                    <div className="timeline-meta">
                      <span style={{ fontSize: '0.74rem', color: 'var(--text-main)', fontWeight: 600 }}>{a.text}</span>
                    </div>
                    <span style={{ fontSize: '0.66rem', color: 'var(--text-muted)' }}>{a.by} • {a.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Instructors Table */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', alignItems: 'center' }}>
                <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>Top Instructors</h3>
                <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table className="instructors-table">
                  <thead><tr>
                    <th>Instructor Name</th><th>Courses</th><th>Students</th><th>Rating</th>
                  </tr></thead>
                  <tbody>
                    {INSTRUCTORS.map((ins, i) => (
                      <tr key={i}>
                        <td>
                          <strong style={{ display: 'block', fontSize: '0.78rem' }}>{ins.name}</strong>
                          <span style={{ fontSize: '0.67rem', color: 'var(--text-muted)' }}>{ins.spec}</span>
                        </td>
                        <td>{ins.courses}</td>
                        <td>{ins.students}</td>
                        <td style={{ fontWeight: 700, color: '#F59E0B' }}>⭐ {ins.rating}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Quick Actions */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <h3 style={{ fontSize: '.95rem', fontWeight: 700, marginBottom: '0.85rem' }}>Quick Actions</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem' }}>
                {QUICK_ACTIONS.map((a, i) => (
                  <div key={i} className="quick-action-card" style={{ padding: '0.65rem 0.5rem', marginBottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.35rem', cursor: 'pointer', textAlign: 'center' }}
                    onClick={() => {
                      if (a.title === 'Create New Course') setIsModalOpen(true);
                      else alert(`${a.title}...`);
                    }}>
                    <span style={{ fontSize: '1.25rem', background: a.bg, width: 32, height: 32, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{a.icon}</span>
                    <strong style={{ fontSize: '0.72rem', color: 'var(--text-main)', display: 'block' }}>{a.title}</strong>
                    <span style={{ fontSize: '0.63rem', color: 'var(--text-muted)' }}>{a.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

        </div>
      </div>

      <CreateCourseModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onCreate={c => setPopularList([c, ...popularList])} />
    </div>
  );
}
