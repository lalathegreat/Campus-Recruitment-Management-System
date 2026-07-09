import React, { useState, useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';
import {
  FiSearch, FiBell, FiMessageSquare, FiMoon, FiSun,
  FiChevronDown, FiPlus, FiDownload, FiMoreVertical,
  FiBookOpen, FiActivity, FiBriefcase, FiCalendar, FiAward,
  FiChevronLeft, FiChevronRight, FiCheckSquare, FiPieChart, FiCpu
} from 'react-icons/fi';
import Sidebar from '../components/Sidebar';
import '../components/Dashboard.css';
import '../components/Assessments.css';

/* ═══ SAMPLE DATA ═══════════════════════════════════════════ */
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

const OVERVIEW_DATA = {
  conducted:   [10,18,15,24,20,30,28,35,32,40,38,45],
  candidates:  [120,150,140,180,160,210,195,240,225,270,250,290],
  passRate:    [60,62,64,65,66,68,67,68,69,70,71,72],
};

const TYPES_DATA = {
  labels: ['Aptitude', 'Technical', 'Coding', 'Behavioral', 'Domain', 'Others'],
  values: [45, 38, 26, 20, 15, 12],
  colors: ['#2563EB', '#6D28D9', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6']
};

const TOP_PERFORMING = [
  { rank: 1, name: 'Data Structures Test', rating: 4.7, candidates: 812, icon: '💻' },
  { rank: 2, name: 'Aptitude Advanced',     rating: 4.6, candidates: 756, icon: '🧠' },
  { rank: 3, name: 'Full Stack Developer Test', rating: 4.5, candidates: 642, icon: '🌐' },
  { rank: 4, name: 'Problem Solving (DSA)', rating: 4.4, candidates: 598, icon: '⚡' },
  { rank: 5, name: 'Communication Skills',  rating: 4.3, candidates: 512, icon: '🗣' }
];

const INITIAL_ASSESSMENTS = [
  { name: 'Full Stack Developer Assessment', type: 'Technical', author: 'Neha Singh', candidates: 756, duration: '90 min', status: 'Completed' },
  { name: 'Aptitude & Reasoning Test',       type: 'Aptitude',  author: 'Arjun Mehta', candidates: 1245, duration: '60 min', status: 'Completed' },
  { name: 'Data Structures & Algorithms Test',type: 'Coding',    author: 'Vikram Singh', candidates: 842, duration: '120 min', status: 'Completed' },
  { name: 'Frontend Developer Assessment',   type: 'Technical', author: 'Priya Patel', candidates: 512, duration: '75 min', status: 'In Progress' },
  { name: 'Communication Skills Evaluation',  type: 'Behavioral',author: 'Sneha Iyer',  candidates: 631, duration: '45 min', status: 'Scheduled' },
  { name: 'Machine Learning Basics Test',     type: 'Technical', author: 'Amit Verma',  candidates: 398, duration: '90 min', status: 'Draft' }
];

const PERFORMANCE_DATA = [
  { label: 'Excellent (80-100%)', count: 1542, pct: '31.8%', color: '#6D28D9' },
  { label: 'Good (60-79%)',       count: 1923, pct: '39.7%', color: '#2563EB' },
  { label: 'Average (40-59%)',    count: 876,  pct: '18.1%', color: '#10B981' },
  { label: 'Below Average (20-39%)', count: 321, pct: '6.6%',  color: '#F59E0B' },
  { label: 'Poor (0-19%)',        count: 180,  pct: '3.7%',  color: '#EF4444' }
];

const INSIGHTS = [
  { icon: '📈', bg: '#d1fae5', text: 'Pass rate improved by 9.2% compared to last month.' },
  { icon: '📋', bg: '#ede9fe', text: 'Aptitude assessments are most attempted.' },
  { icon: '⭐', bg: '#fef3c7', text: 'Average score increased by 6.3% showing improvement.' },
  { icon: '💻', bg: '#dbeafe', text: 'Coding tests have highest average score.' }
];

const DIFFICULTY_DATA = {
  labels: ['Easy', 'Medium', 'Hard', 'Expert'],
  values: [32, 74, 38, 12],
  colors: ['#10B981', '#2563EB', '#F59E0B', '#EF4444']
};

const PROCTORING = [
  { label: 'Live Proctored',  count: 62, pct: 40.0, color: '#6D28D9' },
  { label: 'Auto Proctored',  count: 48, pct: 30.8, color: '#2563EB' },
  { label: 'Record & Review', count: 28, pct: 17.9, color: '#10B981' },
  { label: 'Non-Proctored',   count: 18, pct: 11.3, color: '#cbd5e1' }
];

const QUICK_ACTIONS = [
  { icon: '📝', bg: '#ede9fe', title: 'Create Assessment', desc: 'Build new assessment' },
  { icon: '🗄', bg: '#dbeafe', title: 'Question Bank', desc: 'Manage questions' },
  { icon: '📅', bg: '#fce7f3', title: 'Schedule Assessment', desc: 'Set date & time' },
  { icon: '📋', bg: '#fef3c7', title: 'Assessment Templates', desc: 'Use pre-built templates' },
  { icon: '📤', bg: '#d1fae5', title: 'Import Questions', desc: 'Upload from file' },
  { icon: '⚙', bg: '#fee2e2', title: 'Assessment Settings', desc: 'Configure preferences' }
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

function statusPill(s) {
  const cls = { Completed: 'as-completed', 'In Progress': 'as-progress', Scheduled: 'as-scheduled', Draft: 'as-draft' };
  return <span className={cls[s] || 'as-draft'}>{s}</span>;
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

/* ═══ ASSESSMENT OVERVIEW LINE CHART ══════════════════════ */
function AssessmentOverviewChart() {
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
          { label: 'Assessments Conducted', data: OVERVIEW_DATA.conducted,  borderColor: '#6D28D9', backgroundColor: 'rgba(109,40,217,.08)', fill: true, tension: .4, borderWidth: 2, pointRadius: 3 },
          { label: 'Candidates',            data: OVERVIEW_DATA.candidates, borderColor: '#2563EB', backgroundColor: 'transparent', fill: false, tension: .4, borderWidth: 2, pointRadius: 3 },
          { label: 'Pass Rate %',           data: OVERVIEW_DATA.passRate,   borderColor: '#10B981', backgroundColor: 'transparent', fill: false, tension: .4, borderWidth: 2, pointRadius: 3 },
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
        <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>Assessment Overview</h3>
        <select value={range} onChange={e => setRange(e.target.value)}
          style={{ padding: '.28rem .6rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '.73rem', fontWeight: 600, background: '#fff' }}>
          <option>This Year</option><option>Last Year</option>
        </select>
      </div>
      <div style={{ height: 210 }}><canvas ref={ref} /></div>
    </div>
  );
}

/* ═══ TYPES DOUGHNUT CHART ════════════════════════════════ */
function TypesDoughnut() {
  const ref = useRef(null); const inst = useRef(null);
  const total = TYPES_DATA.values.reduce((a, b) => a + b, 0);
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type: 'doughnut',
      data: { labels: TYPES_DATA.labels, datasets: [{ data: TYPES_DATA.values, backgroundColor: TYPES_DATA.colors, borderWidth: 2, borderColor: '#fff' }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, cutout: '65%' }
    });
    return () => inst.current?.destroy();
  }, []);
  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)', height: '100%' }}>
      <h3 style={{ fontSize: '.95rem', fontWeight: 700, marginBottom: '1rem' }}>Assessments by Type</h3>
      <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
        <div style={{ width: 130, height: 130, position: 'relative', flexShrink: 0 }}>
          <canvas ref={ref} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
            <strong style={{ fontSize: '1.4rem' }}>{total}</strong>
            <span style={{ fontSize: '.6rem', color: 'var(--text-muted)' }}>Total Assessments</span>
          </div>
        </div>
        <div style={{ flex: 1, fontSize: '.73rem', display: 'flex', flexDirection: 'column', gap: '.38rem' }}>
          {TYPES_DATA.labels.map((l, i) => (
            <div key={l} style={{ display: 'flex', alignItems: 'center', gap: '.4rem' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: TYPES_DATA.colors[i], flexShrink: 0 }} />
              <span style={{ flex: 1, color: 'var(--text-muted)' }}>{l}</span>
              <span style={{ fontWeight: 700 }}>{TYPES_DATA.values[i]} ({((TYPES_DATA.values[i]/total)*100).toFixed(1)}%)</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══ RECENT ASSESSMENTS TABLE ════════════════════════════ */
function RecentAssessmentsTable({ data }) {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const PER = 6;
  const filtered = data.filter(a => a.name.toLowerCase().includes(search.toLowerCase()));
  const paged = filtered.slice((page - 1) * PER, page * PER);

  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
      <div style={{ padding: '.9rem 1.25rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>Recent Assessments</h3>
        <div style={{ display: 'flex', gap: '.6rem', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search..."
              style={{ padding: '.3rem .7rem .3rem 1.8rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '.75rem', outline: 'none', width: 150 }} />
            <FiSearch style={{ position: 'absolute', left: '.5rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', fontSize: '.8rem' }} />
          </div>
          <a href="#" style={{ fontSize: '.72rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All →</a>
        </div>
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table className="assess-table">
          <thead><tr>
            <th>Assessment Name</th><th>Type</th><th>Created By</th><th>Candidates</th><th>Duration</th><th>Status</th><th>Actions</th>
          </tr></thead>
          <tbody>
            {paged.map((a, i) => (
              <tr key={i}>
                <td style={{ fontWeight: 700 }}>{a.name}</td>
                <td style={{ color: 'var(--text-muted)' }}>{a.type}</td>
                <td style={{ color: 'var(--text-muted)' }}>{a.author}</td>
                <td><strong>{a.candidates.toLocaleString()}</strong></td>
                <td style={{ color: 'var(--text-muted)' }}>{a.duration}</td>
                <td>{statusPill(a.status)}</td>
                <td>
                  <div style={{ display: 'flex', gap: '0.35rem' }}>
                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><FiDownload /></button>
                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><FiActivity /></button>
                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><FiMoreVertical /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ═══ DIFFICULTY DOUGHNUT CHART ═══════════════════════════ */
function DifficultyDoughnut() {
  const ref = useRef(null); const inst = useRef(null);
  const total = DIFFICULTY_DATA.values.reduce((a, b) => a + b, 0);
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type: 'doughnut',
      data: { labels: DIFFICULTY_DATA.labels, datasets: [{ data: DIFFICULTY_DATA.values, backgroundColor: DIFFICULTY_DATA.colors, borderWidth: 2, borderColor: '#fff' }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, cutout: '65%' }
    });
    return () => inst.current?.destroy();
  }, []);
  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)', height: '100%' }}>
      <h3 style={{ fontSize: '.95rem', fontWeight: 700, marginBottom: '1rem' }}>Assessments by Difficulty</h3>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <div style={{ width: 110, height: 110, position: 'relative', flexShrink: 0 }}>
          <canvas ref={ref} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
            <strong style={{ fontSize: '1.25rem' }}>{total}</strong>
            <span style={{ fontSize: '.54rem', color: 'var(--text-muted)' }}>Total</span>
          </div>
        </div>
        <div style={{ flex: 1, fontSize: '.71rem', display: 'flex', flexDirection: 'column', gap: '.3rem' }}>
          {DIFFICULTY_DATA.labels.map((l, i) => (
            <div key={l} style={{ display: 'flex', alignItems: 'center', gap: '.35rem' }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: DIFFICULTY_DATA.colors[i], flexShrink: 0 }} />
              <span style={{ flex: 1, color: 'var(--text-muted)' }}>{l}</span>
              <span style={{ fontWeight: 700 }}>{DIFFICULTY_DATA.values[i]} ({((DIFFICULTY_DATA.values[i]/total)*100).toFixed(1)}%)</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══ COMPLETION TREND AREA CHART ═════════════════════════ */
function CompletionTrendChart() {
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
          { label: 'Monthly completions', data: [30,45,38,55,48,65,60,78,72,85,80,95], borderColor: '#6D28D9', backgroundColor: 'rgba(109,40,217,.08)', fill: true, tension: .4, borderWidth: 2, pointRadius: 3 },
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { y: { grid: { color: '#f1f5f9' }, max: 100 }, x: { grid: { display: false } } }
      }
    });
    return () => inst.current?.destroy();
  }, [range]);
  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '.85rem' }}>
        <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>Assessment Completion Trend</h3>
        <select value={range} onChange={e => setRange(e.target.value)}
          style={{ padding: '.28rem .6rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '.73rem', fontWeight: 600, background: '#fff' }}>
          <option>This Year</option><option>Last Year</option>
        </select>
      </div>
      <div style={{ height: 120 }}><canvas ref={ref} /></div>
    </div>
  );
}

/* ═══ CREATE ASSESSMENT MODAL ══════════════════════════════ */
function CreateAssessmentModal({ isOpen, onClose, onCreate }) {
  const [name, setName] = useState('');
  const [type, setType] = useState('Technical');
  const [dur,  setDur]  = useState('90 min');

  const handleSubmit = e => {
    e.preventDefault();
    if (!name.trim()) return;
    onCreate({ name, type, author: 'Neha Singh', candidates: 0, duration: dur, status: 'Draft' });
    setName('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000 }}>
      <div style={{ background: '#fff', borderRadius: 12, padding: '1.5rem', width: 340, boxShadow: 'var(--shadow-lg)' }}>
        <h3 style={{ margin: '0 0 1rem', fontSize: '1rem', fontWeight: 800 }}>Create Assessment</h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontSize: '0.74rem', fontWeight: 700 }}>Assessment Name</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. React hooks coding test"
              style={{ padding: '0.45rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '0.8rem', outline: 'none' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontSize: '0.74rem', fontWeight: 700 }}>Type</label>
            <select value={type} onChange={e => setType(e.target.value)}
              style={{ padding: '0.45rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '0.8rem', outline: 'none' }}>
              <option>Technical</option><option>Coding</option><option>Aptitude</option><option>Behavioral</option>
            </select>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontSize: '0.74rem', fontWeight: 700 }}>Duration</label>
            <select value={dur} onChange={e => setDur(e.target.value)}
              style={{ padding: '0.45rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '0.8rem', outline: 'none' }}>
              <option>45 min</option><option>60 min</option><option>90 min</option><option>120 min</option>
            </select>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
            <button type="submit" className="btn-create-assess" style={{ flex: 1, justifyContent: 'center' }}>Create</button>
            <button type="button" className="btn-export-report" style={{ flex: 1, justifyContent: 'center' }} onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ═══ NAVBAR ══════════════════════════════════════════════ */
function ASNavbar({ search, setSearch, theme, setTheme, onCreateClick }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="top-navbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <button style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', color: 'var(--text-muted)' }}>☰</button>
        <div>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>Assessment Dashboard</h2>
          <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>Create, manage and analyze assessments with real-time insights.</span>
        </div>
      </div>
      <div className="top-navbar-search" style={{ maxWidth: 340 }}>
        <span className="search-icon"><FiSearch /></span>
        <input type="text" placeholder="Search assessments, tests, candidates..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <button className="btn-create-assess" onClick={onCreateClick}><FiPlus size={14}/> Create New Assessment</button>
        <button className="btn-export-report" onClick={() => alert('Exporting report...')}><FiDownload size={14}/> Export Report</button>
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
export default function AssessmentDashboard() {
  const [activeTab,      setActiveTab]      = useState('assessments');
  const [theme,          setTheme]          = useState('light');
  const [search,         setSearch]         = useState('');
  const [assessList,     setAssessList]     = useState(INITIAL_ASSESSMENTS);
  const [isModalOpen,    setIsModalOpen]    = useState(false);

  const totalCount = assessList.length + 150; // Mocks
  const conductedCount = assessList.length + 92;

  const kpis = [
    { label: 'Total Assessments',     value: totalCount,     sub: '18.2%', positive: true, icon: '📋', iconBg: '#ede9fe' },
    { label: 'Assessments Conducted', value: conductedCount, sub: '14.7%', positive: true, icon: '⏱',  iconBg: '#dbeafe' },
    { label: 'Total Candidates',      value: '4,842',        sub: '21.6%', positive: true, icon: '👥', iconBg: '#d1fae5' },
    { label: 'Average Score',         value: '72.4%',        sub: '6.3%',  positive: true, icon: '📈', iconBg: '#fef3c7' },
    { label: 'Pass Rate',             value: '68.9%',        sub: '9.2%',  positive: true, icon: '⭐', iconBg: '#fce7f3' },
    { label: 'Total Time Spent',      value: '1,248 hrs',    sub: '16.5%', positive: true, icon: '⏱',  iconBg: '#cffafe' },
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f8fafc', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div style={{ flex: 1, marginLeft: '260px', display: 'flex', flexDirection: 'column' }}>
        <ASNavbar search={search} setSearch={setSearch} theme={theme} setTheme={setTheme} onCreateClick={() => setIsModalOpen(true)} />

        <div style={{ padding: '2rem', marginTop: '70px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

          {/* ROW 1 — KPIs */}
          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: '1rem' }}>
            {kpis.map((k, i) => <KPICard key={i} {...k} />)}
          </section>

          {/* ROW 2 — Assessment Overview | Type Doughnut | Top Performing ranked list */}
          <section className="assessments-grid-three-col">
            <AssessmentOverviewChart />
            <TypesDoughnut />
            {/* Top Performing */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>Top Performing</h3>
                <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
              </div>
              {TOP_PERFORMING.map(r => (
                <div className="rank-course-row" key={r.rank}>
                  <span className="rank-course-num">{r.rank}</span>
                  <div className="rank-course-thumb">{r.icon}</div>
                  <div style={{ flex: 1, minWidth: 0, marginLeft: '0.45rem' }}>
                    <strong style={{ fontSize: '0.77rem', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.name}</strong>
                    <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>⭐ {r.rating} • {r.candidates} candidates</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ROW 3 — Recent Assessments Table | Candidate Performance Bar Chart | AI insights */}
          <section className="assessments-grid-three-col">
            <RecentAssessmentsTable data={assessList} />
            {/* Candidate Performance horizontal bars */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', alignItems: 'center' }}>
                <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>Candidate Performance</h3>
                <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {PERFORMANCE_DATA.map(p => (
                  <div key={p.label}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', fontWeight: 600, marginBottom: '0.2rem' }}>
                      <span>{p.label}</span>
                      <span style={{ color: 'var(--text-muted)' }}>{p.count.toLocaleString()} ({p.pct})</span>
                    </div>
                    <div style={{ height: 6, background: '#e2e8f0', borderRadius: 3, overflow: 'hidden' }}>
                      <div style={{ height: '100%', background: p.color, width: p.pct }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Insights */}
            <div style={{ background: 'linear-gradient(135deg,#faf5ff,#eff6ff)', border: '1px solid #e9d5ff', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
              <h3 style={{ fontSize: '.85rem', fontWeight: 700, margin: '0 0 .5rem', display: 'flex', alignItems: 'center', gap: '.35rem' }}>🤖 AI Assessment Insights</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.48rem' }}>
                {INSIGHTS.map((a, i) => (
                  <div className="ai-rp-row" key={i} style={{ padding: '.38rem 0' }}>
                    <div className="ai-rp-ic" style={{ background: a.bg }}>{a.icon}</div>
                    <p style={{ margin: 0, fontSize: '0.74rem', color: 'var(--text-main)', lineHeight: 1.45 }}>{a.text}</p>
                  </div>
                ))}
              </div>
              <button className="btn-save-settings" style={{ width: '100%', marginTop: '0.65rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.35rem' }}
                onClick={() => alert('Opening detailed AI insights dashboard...')}>View Detailed Insights →</button>
            </div>
          </section>

          {/* ROW 4 — Difficulty Doughnut | Completion trend area chart | Proctoring progress | Quick Actions */}
          <section className="assessments-grid-four-col">
            <DifficultyDoughnut />
            <CompletionTrendChart />
            {/* Proctoring overview */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <h3 style={{ fontSize: '.95rem', fontWeight: 700, marginBottom: '0.85rem' }}>Proctoring Overview</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                {PROCTORING.map(p => (
                  <div key={p.label}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.71rem', fontWeight: 600, marginBottom: '0.2rem' }}>
                      <span>{p.label}</span>
                      <span style={{ color: 'var(--text-muted)' }}>{p.count} ({p.pct}%)</span>
                    </div>
                    <div style={{ height: 5, background: '#e2e8f0', borderRadius: 3, overflow: 'hidden' }}>
                      <div style={{ height: '100%', background: p.color, width: `${p.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <h3 style={{ fontSize: '.95rem', fontWeight: 700, marginBottom: '0.85rem' }}>Quick Actions</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem' }}>
                {QUICK_ACTIONS.map((a, i) => (
                  <div key={i} className="assess-action-card"
                    onClick={() => {
                      if (a.title === 'Create Assessment') setIsModalOpen(true);
                      else alert(`${a.title}...`);
                    }}>
                    <span style={{ fontSize: '1.2rem', background: a.bg, width: 28, height: 28, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '.3rem' }}>{a.icon}</span>
                    <strong style={{ fontSize: '0.72rem', color: 'var(--text-main)', display: 'block' }}>{a.title}</strong>
                    <span style={{ fontSize: '0.63rem', color: 'var(--text-muted)' }}>{a.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

        </div>
      </div>

      <CreateAssessmentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onCreate={a => setAssessList([a, ...assessList])} />
    </div>
  );
}
