import React, { useState, useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';
import {
  FiSearch, FiBell, FiMessageSquare, FiMoon, FiSun,
  FiChevronDown, FiPlus, FiDownload, FiMoreVertical,
  FiBookOpen, FiActivity, FiBriefcase, FiAward, FiCheck,
  FiExternalLink
} from 'react-icons/fi';
import Sidebar from '../components/Sidebar';
import '../components/Dashboard.css';
import '../components/SkillTracker.css';

/* ═══ SAMPLE DATA ═══════════════════════════════════════════ */
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const MONTHS_SHORT = ['Dec','Jan','Feb','Mar','Apr','May'];

const PROF_OVERVIEW = {
  current: [30,35,42,48,50,55,60,62,68,70,72,72],
  target:  [60,65,70,72,75,78,82,85,88,90,92,95],
};

const CATEGORIES = {
  labels: ['Programming', 'Tools & Technologies', 'Soft Skills', 'Data Science', 'Others'],
  values: [11, 5, 4, 2, 2],
  colors: ['#2563EB', '#6D28D9', '#10B981', '#F59E0B', '#EF4444']
};

const TRENDS = {
  programming: [55, 62, 70, 75, 82, 90],
  tools:       [40, 48, 55, 60, 68, 75],
  softSkills:  [50, 53, 56, 58, 62, 65],
  dataScience: [20, 25, 28, 30, 32, 35],
};

const INITIAL_SKILLS = [
  { name: 'React.js',     cat: 'Programming',          prof: 85, date: '12 May 2025' },
  { name: 'JavaScript',   cat: 'Programming',          prof: 90, date: '10 May 2025' },
  { name: 'Node.js',      cat: 'Programming',          prof: 75, date: '08 May 2025' },
  { name: 'Python',       cat: 'Programming',          prof: 80, date: '07 May 2025' },
  { name: 'SQL',          cat: 'Data Science',         prof: 70, date: '05 May 2025' },
  { name: 'Git & GitHub', cat: 'Tools & Technologies', prof: 60, date: '03 May 2025' },
  { name: 'Communication',cat: 'Soft Skills',          prof: 65, date: '01 May 2025' },
  { name: 'Leadership',   cat: 'Soft Skills',          prof: 55, date: '28 Apr 2025' }
];

const ROADMAP = [
  { module: 'HTML, CSS & JavaScript', status: 'Completed',  color: '#10B981' },
  { module: 'React.js Development',   status: 'Completed',  color: '#10B981' },
  { module: 'Node.js & Express',      status: 'In Progress',color: '#2563EB' },
  { module: 'Database (SQL & MongoDB)',status: 'In Progress',color: '#2563EB' },
  { module: 'REST APIs',              status: 'Upcoming',   color: '#cbd5e1' },
  { module: 'Deployment & DevOps',    status: 'Upcoming',   color: '#cbd5e1' }
];

const ASSESSMENTS = [
  { name: 'React.js Assessment',     score: '85%', date: '12 May 2025' },
  { name: 'JavaScript Advanced Test', score: '90%', date: '10 May 2025' },
  { name: 'SQL Queries Test',        score: '70%', date: '05 May 2025' },
  { name: 'Communication Skills Test',score: '65%', date: '01 May 2025' },
  { name: 'Git & GitHub Test',       score: '60%', date: '03 May 2025' }
];

const TOP_SKILLS = [
  { name: 'JavaScript', val: 95 },
  { name: 'React.js',   val: 90 },
  { name: 'Python',     val: 80 },
  { name: 'Node.js',    val: 75 },
  { name: 'SQL',        val: 70 }
];

const CERTIFICATES = [
  { name: 'JavaScript Algorithms', provider: 'HackerRank',     date: '10 May 2025' },
  { name: 'React.js Developer',    provider: 'Meta (Coursera)',date: '15 Apr 2025' },
  { name: 'SQL (Advanced)',        provider: 'HackerRank',     date: '05 Apr 2025' },
  { name: 'Python for Everybody',  provider: 'Coursera',       date: '20 Mar 2025' }
];

const RECOMMENDATIONS = [
  { name: 'TypeScript Fundamentals', tag: 'In Demand', cls: 'tag-demand' },
  { name: 'AWS Cloud Practitioner',  tag: 'Trending',  cls: 'tag-trend' },
  { name: 'Data Structures & Algos', tag: 'Recommended',cls: 'tag-recom' },
  { name: 'System Design Basics',    tag: 'Popular',   cls: 'tag-popular' }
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

function profClass(p) {
  if (p >= 80) return 'prof-badge prof-high';
  if (p >= 60) return 'prof-badge prof-medium';
  return 'prof-badge prof-low';
}

function roadmapPill(s) {
  const cls = { Completed: 'rm-completed', 'In Progress': 'rm-progress', Upcoming: 'rm-upcoming' };
  return <span className={`roadmap-status-pill ${cls[s] || 'rm-upcoming'}`}>{s}</span>;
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

/* ═══ PROFICIENCY OVERVIEW LINE CHART ═════════════════════ */
function ProfOverviewChart() {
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
          { label: 'Current Proficiency %', data: PROF_OVERVIEW.current, borderColor: '#6D28D9', backgroundColor: 'rgba(109,40,217,.08)', fill: true, tension: .4, borderWidth: 2, pointRadius: 3 },
          { label: 'Target Proficiency %',  data: PROF_OVERVIEW.target,  borderColor: '#10B981', backgroundColor: 'transparent', fill: false, tension: .4, borderWidth: 2, pointRadius: 3, borderDash: [4, 4] },
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { position: 'top', align: 'start', labels: { boxWidth: 10, padding: 12, font: { size: 11 } } } },
        scales: { y: { grid: { color: '#f1f5f9' }, max: 100, ticks: { callback: v => v + '%' } }, x: { grid: { display: false } } }
      }
    });
    return () => inst.current?.destroy();
  }, [range]);
  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '.85rem' }}>
        <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>Skill Proficiency Overview</h3>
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
      <h3 style={{ fontSize: '.95rem', fontWeight: 700, marginBottom: '1rem' }}>Skills by Category</h3>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <div style={{ width: 130, height: 130, position: 'relative', flexShrink: 0 }}>
          <canvas ref={ref} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
            <strong style={{ fontSize: '1.4rem' }}>{total}</strong>
            <span style={{ fontSize: '.6rem', color: 'var(--text-muted)' }}>Total Skills</span>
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

/* ═══ OVERALL SKILL GAUGE ═════════════════════════════════ */
function OverallSkillGauge({ rate = 72 }) {
  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
      <h3 style={{ fontSize: '.95rem', fontWeight: 700, marginBottom: '.85rem' }}>Overall Skill Score</h3>
      <div style={{ textAlign: 'center' }}>
        <svg width="180" height="100" viewBox="0 0 180 100" style={{ overflow: 'visible', display: 'block', margin: '0 auto' }}>
          <path d="M 20 90 A 70 70 0 0 1 160 90" fill="none" stroke="#e2e8f0" strokeWidth="12" strokeLinecap="round" />
          <path d="M 20 90 A 70 70 0 0 1 160 90" fill="none" stroke="url(#sgr)" strokeWidth="12" strokeLinecap="round"
            strokeDasharray={`${(rate / 100) * 220} 220`} />
          <defs>
            <linearGradient id="sgr" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#6D28D9" />
            </linearGradient>
          </defs>
          <text x="90" y="80" textAnchor="middle" fontSize="22" fontWeight="800" fill="#0f172a">{rate}%</text>
        </svg>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.68rem', color: 'var(--text-muted)', margin: '-.2rem 1rem 0' }}>
          <span>0%</span><span>100%</span>
        </div>
        <p style={{ fontSize: '.77rem', color: '#10B981', marginTop: '.35rem', fontWeight: 700 }}>Good</p>
        <p style={{ fontSize: '.7rem', color: 'var(--text-muted)', margin: 0 }}>↑ 11.6% vs last month</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '.5rem', marginTop: '1rem', textAlign: 'center' }}>
        {[['Beginner', '3'], ['Intermediate', '12'], ['Advanced', '9']].map(([l, v]) => (
          <div key={l} style={{ padding: '.55rem .4rem', background: '#f8fafc', borderRadius: 8, border: '1px solid var(--border)' }}>
            <div style={{ fontSize: '0.66rem', color: 'var(--text-muted)', marginBottom: '.2rem' }}>{l}</div>
            <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--text-main)' }}>{v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══ IMPROVEMENT TREND CHART ═════════════════════════════ */
function TrendOverviewChart() {
  const ref = useRef(null); const inst = useRef(null);
  const [range, setRange] = useState('Last 6 Months');
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type: 'line',
      data: {
        labels: MONTHS_SHORT,
        datasets: [
          { label: 'Programming', data: TRENDS.programming, borderColor: '#2563EB', fill: false, tension: .4, borderWidth: 2, pointRadius: 3 },
          { label: 'Tools',       data: TRENDS.tools,       borderColor: '#6D28D9', fill: false, tension: .4, borderWidth: 2, pointRadius: 3 },
          { label: 'Soft Skills',  data: TRENDS.softSkills,  borderColor: '#10B981', fill: false, tension: .4, borderWidth: 2, pointRadius: 3 },
          { label: 'Data Science', data: TRENDS.dataScience, borderColor: '#F59E0B', fill: false, tension: .4, borderWidth: 2, pointRadius: 3 },
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { y: { grid: { color: '#f1f5f9' }, max: 100, ticks: { callback: v => v + '%' } }, x: { grid: { display: false } } }
      }
    });
    return () => inst.current?.destroy();
  }, [range]);
  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '.85rem' }}>
        <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>Skill Improvement Trend</h3>
        <select value={range} onChange={e => setRange(e.target.value)}
          style={{ padding: '.28rem .6rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '.73rem', fontWeight: 600, background: '#fff' }}>
          <option>Last 6 Months</option><option>Last 12 Months</option>
        </select>
      </div>
      <div style={{ height: 180 }}><canvas ref={ref} /></div>
    </div>
  );
}

/* ═══ MY SKILLS TABLE ═════════════════════════════════════ */
function SkillsTable({ data }) {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const PER = 6;
  const filtered = data.filter(s => s.name.toLowerCase().includes(search.toLowerCase()));
  const paged = filtered.slice((page - 1) * PER, page * PER);

  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
      <div style={{ padding: '.9rem 1.25rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>My Skills</h3>
        <div style={{ display: 'flex', gap: '.6rem', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search skills..."
              style={{ padding: '.3rem .7rem .3rem 1.8rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '.75rem', outline: 'none', width: 150 }} />
            <FiSearch style={{ position: 'absolute', left: '.5rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', fontSize: '.8rem' }} />
          </div>
          <a href="#" style={{ fontSize: '.72rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All Skills →</a>
        </div>
      </div>
      <div style={{ overflowX: 'auto', maxHeight: 250 }}>
        <table className="skills-table">
          <thead><tr>
            <th>Skill</th><th>Category</th><th>Proficiency</th><th>Progress</th><th>Last Assessed</th><th>Actions</th>
          </tr></thead>
          <tbody>
            {paged.map((s, i) => (
              <tr key={i}>
                <td style={{ fontWeight: 700 }}>{s.name}</td>
                <td style={{ color: 'var(--text-muted)' }}>{s.cat}</td>
                <td><span className={profClass(s.prof)}>{s.prof}%</span></td>
                <td style={{ minWidth: 90 }}>
                  <div style={{ height: 5, background: '#e2e8f0', borderRadius: 3, overflow: 'hidden' }}>
                    <div style={{ height: '100%', background: '#6D28D9', width: `${s.prof}%` }} />
                  </div>
                </td>
                <td style={{ color: 'var(--text-muted)' }}>{s.date}</td>
                <td><button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: '1rem' }}><FiMoreVertical /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ═══ LEARNING PATH ═══════════════════════════════════════ */
function LearningPath() {
  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', alignItems: 'center' }}>
        <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>Learning Path Progress</h3>
        <span style={{ background: '#ede9fe', color: '#6D28D9', fontSize: '.68rem', fontWeight: 700, padding: '.15rem .45rem', borderRadius: 12 }}>65% Complete</span>
      </div>
      <strong style={{ fontSize: '.84rem', color: 'var(--text-main)', display: 'block', marginBottom: '0.65rem' }}>Full Stack Web Developer</strong>
      <div className="roadmap-wrap">
        {ROADMAP.map((r, i) => (
          <div className="roadmap-step" key={i}>
            <div className="roadmap-step-left">
              <span className="roadmap-indicator" style={{ background: r.color }} />
              <span style={{ fontWeight: 600 }}>{r.module}</span>
            </div>
            {roadmapPill(r.status)}
          </div>
        ))}
      </div>
      <a href="#" style={{ fontSize: '.72rem', color: '#2563EB', textDecoration: 'none', fontWeight: 700, display: 'block', marginTop: '0.85rem', textAlign: 'center' }}>View Full Learning Path →</a>
    </div>
  );
}

/* ═══ ADD SKILL MODAL ══════════════════════════════════════ */
function AddSkillModal({ isOpen, onClose, onAdd }) {
  const [name, setName] = useState('');
  const [cat,  setCat]  = useState('Programming');
  const [prof, setProf] = useState(70);

  const handleSubmit = e => {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd({ name, cat, prof: parseInt(prof), date: 'Today' });
    setName('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000 }}>
      <div style={{ background: '#fff', borderRadius: 12, padding: '1.5rem', width: 340, boxShadow: 'var(--shadow-lg)' }}>
        <h3 style={{ margin: '0 0 1rem', fontSize: '1rem', fontWeight: 800 }}>Add New Skill</h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontSize: '0.74rem', fontWeight: 700 }}>Skill Name</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Docker, TypeScript"
              style={{ padding: '0.45rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '0.8rem', outline: 'none' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontSize: '0.74rem', fontWeight: 700 }}>Category</label>
            <select value={cat} onChange={e => setCat(e.target.value)}
              style={{ padding: '0.45rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '0.8rem', outline: 'none' }}>
              <option>Programming</option><option>Tools & Technologies</option><option>Soft Skills</option><option>Data Science</option>
            </select>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontSize: '0.74rem', fontWeight: 700 }}>Proficiency: {prof}%</label>
            <input type="range" min="10" max="100" value={prof} onChange={e => setProf(e.target.value)} style={{ cursor: 'pointer' }} />
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
            <button type="submit" className="btn-add-skill" style={{ flex: 1, justifyContent: 'center' }}>Save Skill</button>
            <button type="button" className="btn-export-report" style={{ flex: 1, justifyContent: 'center' }} onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ═══ NAVBAR ══════════════════════════════════════════════ */
function SKNavbar({ search, setSearch, theme, setTheme, onAddClick }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="top-navbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <button style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', color: 'var(--text-muted)' }}>☰</button>
        <div>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>Skill Tracker Dashboard</h2>
          <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>Track, analyze and improve skills for better career opportunities.</span>
        </div>
      </div>
      <div className="top-navbar-search" style={{ maxWidth: 340 }}>
        <span className="search-icon"><FiSearch /></span>
        <input type="text" placeholder="Search skills, categories, assessments..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <button className="btn-add-skill" onClick={onAddClick}><FiPlus size={14}/> Add New Skill</button>
        <button className="btn-export-report" onClick={() => alert('Exporting report...')}><FiDownload size={14}/> Export Report</button>
        <div style={{ display: 'flex', gap: '1rem', fontSize: '1.15rem', color: 'var(--text-muted)', cursor: 'pointer', alignItems: 'center' }}>
          <span style={{ position: 'relative' }}>
            <FiBell />
            <span style={{ position: 'absolute', top: -6, right: -6, width: 15, height: 15, background: '#EF4444', borderRadius: '50%', display: 'flex', alignItems: 'center', justify: 'center', color: '#fff', fontSize: '0.6rem', fontWeight: 700 }}>12</span>
          </span>
          <span style={{ position: 'relative' }}>
            <FiMessageSquare />
            <span style={{ position: 'absolute', top: -6, right: -6, width: 15, height: 15, background: '#EF4444', borderRadius: '50%', display: 'flex', alignItems: 'center', justify: 'center', color: '#fff', fontSize: '0.6rem', fontWeight: 700 }}>6</span>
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
export default function SkillTrackerDashboard() {
  const [activeTab,    setActiveTab]    = useState('skill-tracker');
  const [theme,        setTheme]        = useState('light');
  const [search,       setSearch]       = useState('');
  const [skills,       setSkills]       = useState(INITIAL_SKILLS);
  const [isModalOpen,  setIsModalOpen]  = useState(false);

  const totalSkills = skills.length;
  const inProgressCount = skills.filter(s => s.prof < 80).length;
  const learnedCount = skills.filter(s => s.prof >= 80).length;

  const kpis = [
    { label: 'Total Skills',        value: totalSkills,  sub: '14.3%', positive: true, icon: '📚', iconBg: '#ede9fe' },
    { label: 'Skills Learned',      value: learnedCount,  sub: '20.5%', positive: true, icon: '✅', iconBg: '#d1fae5' },
    { label: 'In Progress',         value: inProgressCount,  sub: '8.2%',  positive: true, icon: '⏱',  iconBg: '#fef3c7' },
    { label: 'Assessments Taken',   value: '18',          sub: '10.7%', positive: true, icon: '📋', iconBg: '#dbeafe' },
    { label: 'Average Proficiency', value: '72%',         sub: '11.6%', positive: true, icon: '📈', iconBg: '#cffafe' },
    { label: 'Certificates Earned', value: '8',           sub: '33.3%', positive: true, icon: '🏆', iconBg: '#fce7f3' },
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f8fafc', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div style={{ flex: 1, marginLeft: '260px', display: 'flex', flexDirection: 'column' }}>
        <SKNavbar search={search} setSearch={setSearch} theme={theme} setTheme={setTheme} onAddClick={() => setIsModalOpen(true)} />

        <div style={{ padding: '2rem', marginTop: '70px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

          {/* ROW 1 — KPIs */}
          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: '1rem' }}>
            {kpis.map((k, i) => <KPICard key={i} {...k} />)}
          </section>

          {/* ROW 2 — Line Chart | Category Doughnut | Overall Skill Gauge */}
          <section className="skill-tracker-grid">
            <ProfOverviewChart />
            <CategoriesDoughnut />
            <OverallSkillGauge rate={72} />
          </section>

          {/* ROW 3 — My Skills Table | Learning Path | Trend Chart */}
          <section className="skill-tracker-grid">
            <SkillsTable data={skills} />
            <LearningPath />
            <TrendOverviewChart />
          </section>

          {/* ROW 4 — 4 sections */}
          <section className="skill-tracker-four-col">
            {/* Assessments */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                <h3 style={{ fontSize: '.92rem', fontWeight: 700 }}>Recent Assessments</h3>
                <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
              </div>
              {ASSESSMENTS.map((a, i) => (
                <div className="as-row" key={i}>
                  <div style={{ flex: 1 }}>
                    <strong style={{ fontSize: '0.78rem', display: 'block' }}>{a.name}</strong>
                    <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>{a.date}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.55rem', alignItems: 'center' }}>
                    <strong style={{ fontSize: '0.82rem' }}>{a.score}</strong>
                    <span style={{ background: '#d1fae5', color: '#065f46', fontSize: '0.63rem', fontWeight: 700, padding: '0.12rem 0.4rem', borderRadius: 4 }}>Passed</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Top Skills Progress */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '.92rem', fontWeight: 700 }}>Top Skills</h3>
                <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                {TOP_SKILLS.map(s => (
                  <div key={s.name}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', fontWeight: 600, marginBottom: '0.2rem' }}>
                      <span>{s.name}</span>
                      <span style={{ color: 'var(--text-muted)' }}>{s.val}%</span>
                    </div>
                    <div style={{ height: 6, background: '#e2e8f0', borderRadius: 3, overflow: 'hidden' }}>
                      <div style={{ height: '100%', background: '#6D28D9', width: `${s.val}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certificates */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                <h3 style={{ fontSize: '.92rem', fontWeight: 700 }}>Certificates Earned</h3>
                <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
              </div>
              {CERTIFICATES.map((c, i) => (
                <div className="cert-dl-card" key={i}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <strong style={{ fontSize: '0.78rem', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.name}</strong>
                    <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>{c.provider} • {c.date}</span>
                  </div>
                  <button onClick={() => alert(`Downloading ${c.name} Certificate...`)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>⬇</button>
                </div>
              ))}
            </div>

            {/* Recommended for You */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                <h3 style={{ fontSize: '.92rem', fontWeight: 700 }}>Recommended</h3>
                <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
              </div>
              {RECOMMENDATIONS.map((r, i) => (
                <div className="rec-learning-row" key={i}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <strong style={{ fontSize: '0.78rem', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.name}</strong>
                    <span className={`rec-tag-pill ${r.cls}`}>{r.tag}</span>
                  </div>
                  <button className="btn-add-skill" style={{ padding: '0.2rem 0.6rem', fontSize: '0.68rem', borderRadius: 4 }} onClick={() => alert(`Started ${r.name}...`)}>Start</button>
                </div>
              ))}
            </div>
          </section>

        </div>
      </div>

      <AddSkillModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onAdd={s => setSkills([s, ...skills])} />
    </div>
  );
}
