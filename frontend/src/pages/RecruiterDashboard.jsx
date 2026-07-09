import React, { useState, useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';
import {
  FiSearch, FiBell, FiMessageSquare, FiMoon, FiSun,
  FiChevronDown, FiPlus, FiDownload, FiMoreVertical,
  FiBriefcase, FiFileText, FiUsers, FiCalendar, FiCheckSquare,
  FiAward, FiPieChart, FiTrendingUp, FiVideo, FiMapPin
} from 'react-icons/fi';
import Sidebar from '../components/Sidebar';
import '../components/Dashboard.css';

/* ═══ SAMPLE DATA ═══════════════════════════════════════════ */
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

const OVERVIEW_DATA = {
  apps:        [150, 200, 180, 250, 220, 300, 280, 340, 320, 410, 390, 480],
  shortlisted: [40,  60,  55,  85,  70,  95,  80, 110, 100, 130, 120, 150],
  interviews:  [15,  22,  20,  32,  25,  40,  35,  48,  42,  55,  50,  65],
  offers:      [5,   8,   7,   12,  10,  15,  12,  20,  18,  24,  22,  28],
};

const STATUS_DATA = {
  labels: ['Applied', 'Shortlisted', 'Interview Scheduled', 'Offered', 'Rejected'],
  values: [712, 215, 183, 98, 40],
  colors: ['#2563EB', '#6D28D9', '#10B981', '#F59E0B', '#EF4444']
};

const SOURCE_DATA = {
  labels: ['Company Website', 'Job Portal', 'Employee Referral', 'Campus Drive', 'Other'],
  values: [512, 398, 198, 102, 38],
  colors: ['#2563EB', '#6D28D9', '#10B981', '#F59E0B', '#64748B']
};

const INITIAL_JOBS = [
  { id: 'j1', name: 'Software Engineer', apps: 215, shortlisted: 42, interviews: 18, status: 'Active' },
  { id: 'j2', name: 'Data Analyst',     apps: 168, shortlisted: 35, interviews: 12, status: 'Active' },
  { id: 'j3', name: 'Product Manager',  apps: 142, shortlisted: 28, interviews: 8,  status: 'Active' },
  { id: 'j4', name: 'UI/UX Designer',   apps: 98,  shortlisted: 18, interviews: 6,  status: 'Active' },
  { id: 'j5', name: 'DevOps Engineer',  apps: 76,  shortlisted: 12, interviews: 4,  status: 'Active' }
];

const SKILLS = [
  { name: 'JavaScript', pct: 65, color: '#2563EB' },
  { name: 'React.js',   pct: 58, color: '#6D28D9' },
  { name: 'Node.js',    pct: 52, color: '#F59E0B' },
  { name: 'Python',     pct: 48, color: '#EF4444' },
  { name: 'SQL',        pct: 45, color: '#10B981' },
  { name: 'AWS',        pct: 32, color: '#6366F1' },
  { name: 'Docker',     pct: 28, color: '#06B6D4' }
];

const ACTIVITIES = [
  { text: 'New application received for Software Engineer', by: 'by Priya Patel', time: '10 mins ago', type: 'app' },
  { text: 'Interview scheduled with Rahul Sharma', by: 'for Data Analyst position', time: '1 hour ago', type: 'int' },
  { text: 'Karan Mehta has been shortlisted', by: 'for Product Manager position', time: '2 hours ago', type: 'sh' },
  { text: 'Offer accepted by Sneha Iyer', by: 'for Software Engineer position', time: '3 hours ago', type: 'off' },
  { text: 'New job posting published: DevOps Engineer', by: 'by Amit Verma', time: '4 hours ago', type: 'job' }
];

const INTERVIEWS = [
  { name: 'Rahul Sharma', role: 'Software Engineer', date: '16 May 2025', time: '10:00 AM', mode: 'Video', link: 'Google Meet' },
  { name: 'Priya Patel',   role: 'Data Analyst',     date: '16 May 2025', time: '11:30 AM', mode: 'Video', link: 'Zoom' },
  { name: 'Arjun Mehta',  role: 'Product Manager',  date: '17 May 2025', time: '02:00 PM', mode: 'Onsite', link: 'Conf Room A' },
  { name: 'Neha Singh',   role: 'UI/UX Designer',   date: '17 May 2025', time: '04:00 PM', mode: 'Video', link: 'Microsoft Teams' }
];

const QUICK_ACTIONS = [
  { icon: '📝', bg: '#ede9fe', title: 'Post New Job', desc: 'Create a new job opening' },
  { icon: '🔍', bg: '#d1fae5', title: 'Search Candidates', desc: 'Find the best matches' },
  { icon: '📋', bg: '#dbeafe', title: 'View Applications', desc: 'Browse all applications' },
  { icon: '📅', bg: '#fef3c7', title: 'Schedule Interview', desc: 'Book interviews' },
  { icon: '👥', bg: '#fce7f3', title: 'Candidate Pipeline', desc: 'View hiring pipeline' },
  { icon: '📊', bg: '#e0f2fe', title: 'Generate Report', desc: 'Download reports' }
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

/* ═══ APPLICATIONS OVERVIEW LINE CHART ════════════════════ */
function AppsOverviewChart() {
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
          { label: 'Applications', data: OVERVIEW_DATA.apps,        borderColor: '#2563EB', backgroundColor: 'rgba(37,99,235,.05)', fill: true, tension: .4, borderWidth: 2, pointRadius: 3 },
          { label: 'Shortlisted',  data: OVERVIEW_DATA.shortlisted, borderColor: '#6D28D9', fill: false, tension: .4, borderWidth: 2, pointRadius: 3 },
          { label: 'Interviews',   data: OVERVIEW_DATA.interviews,  borderColor: '#10B981', fill: false, tension: .4, borderWidth: 2, pointRadius: 3 },
          { label: 'Offers',       data: OVERVIEW_DATA.offers,      borderColor: '#F59E0B', fill: false, tension: .4, borderWidth: 2, pointRadius: 3 },
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { position: 'top', align: 'start', labels: { boxWidth: 10, padding: 12, font: { size: 11 } } } },
        scales: { y: { grid: { color: '#f1f5f9' }, max: 550 }, x: { grid: { display: false } } }
      }
    });
    return () => inst.current?.destroy();
  }, [range]);
  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '.85rem' }}>
        <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>Applications Overview</h3>
        <select value={range} onChange={e => setRange(e.target.value)}
          style={{ padding: '.28rem .6rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '.73rem', fontWeight: 600, background: '#fff' }}>
          <option>This Year</option><option>Last Year</option>
        </select>
      </div>
      <div style={{ height: 210 }}><canvas ref={ref} /></div>
    </div>
  );
}

/* ═══ APPLICATIONS BY STATUS DOUGHNUT ═════════════════════ */
function StatusDoughnut() {
  const ref = useRef(null); const inst = useRef(null);
  const total = STATUS_DATA.values.reduce((a, b) => a + b, 0);
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type: 'doughnut',
      data: { labels: STATUS_DATA.labels, datasets: [{ data: STATUS_DATA.values, backgroundColor: STATUS_DATA.colors, borderWidth: 2, borderColor: '#fff' }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, cutout: '65%' }
    });
    return () => inst.current?.destroy();
  }, []);
  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)', height: '100%' }}>
      <h3 style={{ fontSize: '.95rem', fontWeight: 700, marginBottom: '1rem' }}>Applications by Status</h3>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <div style={{ width: 130, height: 130, position: 'relative', flexShrink: 0 }}>
          <canvas ref={ref} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
            <strong style={{ fontSize: '1.4rem' }}>{total.toLocaleString()}</strong>
            <span style={{ fontSize: '.6rem', color: 'var(--text-muted)' }}>Total</span>
          </div>
        </div>
        <div style={{ flex: 1, fontSize: '.73rem', display: 'flex', flexDirection: 'column', gap: '.38rem' }}>
          {STATUS_DATA.labels.map((l, i) => (
            <div key={l} style={{ display: 'flex', alignItems: 'center', gap: '.4rem' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: STATUS_DATA.colors[i], flexShrink: 0 }} />
              <span style={{ flex: 1, color: 'var(--text-muted)' }}>{l}</span>
              <span style={{ fontWeight: 700 }}>{STATUS_DATA.values[i]} ({((STATUS_DATA.values[i]/total)*100).toFixed(1)}%)</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══ RECRUITMENT FUNNEL CHART ════════════════════════════ */
function FunnelChart() {
  const steps = [
    { label: 'Applications', count: 1248, pct: 100, color: '#2563EB' },
    { label: 'Shortlisted',  count: 215,  pct: 17.2, color: '#6D28D9' },
    { label: 'Interviews',   count: 78,   pct: 6.3,  color: '#10B981' },
    { label: 'Offers',       count: 24,   pct: 1.9,  color: '#F59E0B' },
    { label: 'Hired',        count: 12,   pct: 1.0,  color: '#EF4444' }
  ];

  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)', height: '100%', display: 'flex', flexDirection: 'column', justify: 'space-between' }}>
      <h3 style={{ fontSize: '.95rem', fontWeight: 700, marginBottom: '0.85rem' }}>Funnel Overview</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', margin: 'auto 0' }}>
        {steps.map((s, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <span style={{ width: 80, fontSize: '0.74rem', color: 'var(--text-muted)' }}>{s.label}</span>
            <div style={{ flex: 1, height: 22, background: '#f8fafc', borderRadius: 4, overflow: 'hidden', position: 'relative' }}>
              <div style={{ height: '100%', background: s.color, width: `${s.pct}%`, transition: 'width 0.8s ease' }} />
              <span style={{ position: 'absolute', left: '0.5rem', top: '50%', transform: 'translateY(-50%)', fontSize: '0.68rem', fontWeight: 700, color: s.pct > 30 ? '#fff' : '#0f172a' }}>
                {s.count} ({s.pct}%)
              </span>
            </div>
          </div>
        ))}
      </div>
      <div style={{ textAlign: 'center', fontSize: '0.74rem', fontWeight: 700, color: '#10B981', borderTop: '1px solid #f1f5f9', paddingTop: '0.65rem', marginTop: '0.65rem' }}>
        Conversion Rate: 1.0%
      </div>
    </div>
  );
}

/* ═══ RECENT JOB POSTINGS TABLE ═══════════════════════════ */
function RecentJobsTable({ data }) {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const PER = 5;
  const filtered = data.filter(j => j.name.toLowerCase().includes(search.toLowerCase()));
  const paged = filtered.slice((page - 1) * PER, page * PER);

  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
      <div style={{ padding: '.9rem 1.25rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>Recent Job Postings</h3>
        <div style={{ display: 'flex', gap: '.6rem', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search..."
              style={{ padding: '.3rem .7rem .3rem 1.8rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '.75rem', outline: 'none', width: 140 }} />
            <FiSearch style={{ position: 'absolute', left: '.5rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', fontSize: '.8rem' }} />
          </div>
          <a href="#" style={{ fontSize: '.72rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
        </div>
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table className="assess-table">
          <thead><tr>
            <th>Job Title</th><th>Applications</th><th>Shortlisted</th><th>Interviews</th><th>Status</th><th>Actions</th>
          </tr></thead>
          <tbody>
            {paged.map((j, i) => (
              <tr key={i}>
                <td style={{ fontWeight: 700 }}>{j.name}</td>
                <td>{j.apps}</td>
                <td>{j.shortlisted}</td>
                <td>{j.interviews}</td>
                <td><span className="as-completed" style={{ background: '#d1fae5', color: '#065f46' }}>{j.status}</span></td>
                <td><button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><FiMoreVertical /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ═══ APPLICATIONS BY SOURCE DOUGHNUT ═════════════════════ */
function SourceDoughnut() {
  const ref = useRef(null); const inst = useRef(null);
  const total = SOURCE_DATA.values.reduce((a, b) => a + b, 0);
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type: 'doughnut',
      data: { labels: SOURCE_DATA.labels, datasets: [{ data: SOURCE_DATA.values, backgroundColor: SOURCE_DATA.colors, borderWidth: 2, borderColor: '#fff' }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, cutout: '65%' }
    });
    return () => inst.current?.destroy();
  }, []);
  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)', height: '100%' }}>
      <h3 style={{ fontSize: '.95rem', fontWeight: 700, marginBottom: '1rem' }}>Applications by Source</h3>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <div style={{ width: 120, height: 120, position: 'relative', flexShrink: 0 }}>
          <canvas ref={ref} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
            <strong style={{ fontSize: '1.3rem' }}>{total.toLocaleString()}</strong>
            <span style={{ fontSize: '.58rem', color: 'var(--text-muted)' }}>Total</span>
          </div>
        </div>
        <div style={{ flex: 1, fontSize: '.71rem', display: 'flex', flexDirection: 'column', gap: '.3rem' }}>
          {SOURCE_DATA.labels.map((l, i) => (
            <div key={l} style={{ display: 'flex', alignItems: 'center', gap: '.35rem' }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: SOURCE_DATA.colors[i], flexShrink: 0 }} />
              <span style={{ flex: 1, color: 'var(--text-muted)' }}>{l}</span>
              <span style={{ fontWeight: 700 }}>{SOURCE_DATA.values[i]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══ POST JOB MODAL ═══════════════════════════════════════ */
function PostJobModal({ isOpen, onClose, onPost }) {
  const [title, setTitle] = useState('');
  const [status, setStatus] = useState('Active');

  const handleSubmit = e => {
    e.preventDefault();
    if (!title.trim()) return;
    onPost({ name: title, apps: 0, shortlisted: 0, interviews: 0, status });
    setTitle('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000 }}>
      <div style={{ background: '#fff', borderRadius: 12, padding: '1.5rem', width: 340, boxShadow: 'var(--shadow-lg)' }}>
        <h3 style={{ margin: '0 0 1rem', fontSize: '1rem', fontWeight: 800 }}>Post New Job Opening</h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontSize: '0.74rem', fontWeight: 700 }}>Job Title</label>
            <input type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Junior Web Developer"
              style={{ padding: '0.45rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '0.8rem', outline: 'none' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontSize: '0.74rem', fontWeight: 700 }}>Status</label>
            <select value={status} onChange={e => setStatus(e.target.value)}
              style={{ padding: '0.45rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '0.8rem', outline: 'none' }}>
              <option>Active</option><option>Draft</option>
            </select>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
            <button type="submit" className="btn-create-assess" style={{ flex: 1, justifyContent: 'center' }}>Publish</button>
            <button type="button" className="btn-export-report" style={{ flex: 1, justifyContent: 'center' }} onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ═══ NAVBAR ══════════════════════════════════════════════ */
function RCNavbar({ search, setSearch, theme, setTheme, onPostClick }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="top-navbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <button style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', color: 'var(--text-muted)' }}>☰</button>
        <div>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>Recruiter Dashboard</h2>
          <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>Manage jobs, candidates and recruitment activities.</span>
        </div>
      </div>
      <div className="top-navbar-search" style={{ maxWidth: 340 }}>
        <span className="search-icon"><FiSearch /></span>
        <input type="text" placeholder="Search candidates, jobs, applications..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <button className="btn-create-assess" onClick={onPostClick}><FiPlus size={14}/> Post New Job</button>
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
            <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#6D28D9', color: '#fff', display: 'flex', alignItems: 'center', justify: 'center', fontWeight: 700, fontSize: '0.8rem' }}>AV</div>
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
export default function RecruiterDashboard() {
  const [activeTab,    setActiveTab]    = useState('dashboard');
  const [theme,        setTheme]        = useState('light');
  const [search,       setSearch]       = useState('');
  const [jobsList,     setJobsList]     = useState(INITIAL_JOBS);
  const [isModalOpen,  setIsModalOpen]  = useState(false);

  const activeJobsCount = jobsList.length + 13; // Mocks
  const appsCount = jobsList.reduce((acc, curr) => acc + curr.apps, 0) + 700;

  const kpis = [
    { label: 'Active Jobs',     value: activeJobsCount, sub: '20.0%', positive: true, icon: '💼', iconBg: '#ede9fe' },
    { label: 'Applications',    value: appsCount.toLocaleString(), sub: '18.6%', positive: true, icon: '👥', iconBg: '#dbeafe' },
    { label: 'Shortlisted',     value: '215',           sub: '15.4%', positive: true, icon: '✔️', iconBg: '#d1fae5' },
    { label: 'Interviews',      value: '78',            sub: '10.3%', positive: true, icon: '📹', iconBg: '#fef3c7' },
    { label: 'Offers Made',     value: '24',            sub: '9.1%',  positive: true, icon: '📄', iconBg: '#fce7f3' },
    { label: 'Hires',           value: '12',            sub: '14.3%', positive: true, icon: '👥', iconBg: '#cffafe' }
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f8fafc', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} mode="recruiter" />

      <div style={{ flex: 1, marginLeft: '260px', display: 'flex', flexDirection: 'column' }}>
        <RCNavbar search={search} setSearch={setSearch} theme={theme} setTheme={setTheme} onPostClick={() => setIsModalOpen(true)} />

        <div style={{ padding: '2rem', marginTop: '70px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

          {/* ROW 1 — KPIs */}
          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: '1rem' }}>
            {kpis.map((k, i) => <KPICard key={i} {...k} />)}
          </section>

          {/* ROW 2 — Overview Line | Status Doughnut | Funnel Overview */}
          <section className="assessments-grid-three-col">
            <AppsOverviewChart />
            <StatusDoughnut />
            <FunnelChart />
          </section>

          {/* ROW 3 — Recent Jobs | Skills Progress | Recent Activities */}
          <section className="assessments-grid-three-col">
            <RecentJobsTable data={jobsList} />
            {/* Top Skills In Demand */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', alignItems: 'center' }}>
                <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>Top Skills in Demand</h3>
                <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                {SKILLS.map(s => (
                  <div key={s.name}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.71rem', fontWeight: 600, marginBottom: '0.2rem' }}>
                      <span>{s.name}</span>
                      <span style={{ color: 'var(--text-muted)' }}>{s.pct}%</span>
                    </div>
                    <div style={{ height: 5, background: '#e2e8f0', borderRadius: 3, overflow: 'hidden' }}>
                      <div style={{ height: '100%', background: s.color, width: `${s.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Activities Timeline */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', alignItems: 'center' }}>
                <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>Recent Activities</h3>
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
          </section>

          {/* ROW 4 — Upcoming Interviews | Source Doughnut | Quick Actions */}
          <section className="assessments-grid-three-col">
            {/* Upcoming Interviews */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', alignItems: 'center' }}>
                <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>Upcoming Interviews</h3>
                <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View Calendar</a>
              </div>
              {INTERVIEWS.map((c, i) => (
                <div className="bm-item-row" key={i}>
                  <div className="bm-logo-box" style={{ background: '#eff6ff' }}>👤</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <strong style={{ fontSize: '0.78rem', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.name}</strong>
                    <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)', display: 'block' }}>{c.role}</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.15rem' }}>
                    <span style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--text-main)' }}>{c.date}</span>
                    <span style={{ fontSize: '0.63rem', color: 'var(--text-muted)' }}>{c.time}</span>
                  </div>
                  <span className="status-tag-live" style={{ background: c.mode === 'Video' ? '#ede9fe' : '#fee2e2', color: c.mode === 'Video' ? '#6D28D9' : '#ef4444' }}>{c.mode}</span>
                </div>
              ))}
            </div>

            <SourceDoughnut />

            {/* Quick Actions */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <h3 style={{ fontSize: '.95rem', fontWeight: 700, marginBottom: '0.85rem' }}>Quick Actions</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem' }}>
                {QUICK_ACTIONS.map((a, i) => (
                  <div key={i} className="quick-action-card" style={{ padding: '0.65rem 0.5rem', marginBottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.35rem', cursor: 'pointer', textAlign: 'center' }}
                    onClick={() => {
                      if (a.title === 'Post New Job') setIsModalOpen(true);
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

      <PostJobModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onPost={j => setJobsList([j, ...jobsList])} />
    </div>
  );
}
