import React, { useState, useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';
import {
  FiSearch, FiBell, FiMessageSquare, FiMoon, FiSun,
  FiChevronDown, FiPlus, FiDownload, FiMoreVertical,
  FiBookOpen, FiActivity, FiBriefcase, FiCalendar, FiAward,
  FiChevronLeft, FiChevronRight, FiUsers, FiMapPin, FiHeart, FiStar
} from 'react-icons/fi';
import Sidebar from '../components/Sidebar';
import '../components/Dashboard.css';
import '../components/Alumni.css';

/* ═══ SAMPLE DATA ═══════════════════════════════════════════ */
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

const GROWTH_DATA = [1000, 1200, 1500, 1800, 2200, 2500, 2800, 3200, 3500, 3800, 4100, 4382];

const BATCH_DATA = {
  labels: ['2020-2024', '2015-2019', '2010-2014', '2005-2009', 'Before 2005'],
  values: [1542, 1238, 876, 492, 234],
  colors: ['#2563EB', '#6D28D9', '#10B981', '#F59E0B', '#EF4444']
};

const LOCATIONS = [
  { name: 'Bangalore', count: 1812, pct: '41.3%', color: '#2563EB' },
  { name: 'Mumbai',    count: 724,  pct: '16.5%', color: '#6D28D9' },
  { name: 'Hyderabad', count: 582,  pct: '13.3%', color: '#10B981' },
  { name: 'Pune',      count: 456,  pct: '10.4%', color: '#F59E0B' },
  { name: 'Chennai',   count: 328,  pct: '7.5%',  color: '#EF4444' },
  { name: 'Others',    count: 480,  pct: '11.0%', color: '#64748B' }
];

const INITIAL_ALUMNI = [
  { name: 'Rahul Sharma', batch: '2021', comp: 'Google',    role: 'Software Engineer', loc: 'Bangalore' },
  { name: 'Priya Patel',   batch: '2020', comp: 'Microsoft', role: 'Product Manager',  loc: 'Hyderabad' },
  { name: 'Arjun Mehta',  batch: '2019', comp: 'Amazon',    role: 'SDE II',           loc: 'Bangalore' },
  { name: 'Neha Singh',   batch: '2018', comp: 'Adobe',     role: 'UX Designer',      loc: 'Pune' },
  { name: 'Amit Verma',   batch: '2017', comp: 'Oracle',    role: 'Senior Developer', loc: 'Mumbai' },
  { name: 'Sneha Iyer',   batch: '2016', comp: 'Salesforce', role: 'Business Analyst', loc: 'Bangalore' }
];

const TOP_COMPANIES = {
  labels: ['Google', 'Microsoft', 'Amazon', 'Infosys', 'TCS', 'Accenture'],
  values: [486, 382, 356, 298, 245, 198]
};

const UPCOMING_EVENTS = [
  { name: 'Alumni Meet 2025',           date: '24 May 2025', time: '10:00 AM', venue: 'Campus Auditorium' },
  { name: 'Tech Talk with Alumni',      date: '31 May 2025', time: '04:00 PM', venue: 'Seminar Hall 1' },
  { name: 'Career Guidance Session',     date: '07 Jun 2025', time: '11:00 AM', venue: 'Virtual (Zoom)' },
  { name: 'Startup Networking Event',   date: '14 Jun 2025', time: '05:00 PM', venue: 'Virtual (Meet)' }
];

const MENTORS = [
  { name: 'Rahul Sharma', comp: 'Google',    mentees: 24, sessions: 18 },
  { name: 'Priya Patel',   comp: 'Microsoft', mentees: 16, sessions: 12 },
  { name: 'Arjun Mehta',  comp: 'Amazon',    mentees: 14, sessions: 9 }
];

const REFERRALS_DATA = {
  labels: ['Successful Hires', 'Interviewed', 'Under Review', 'Shortlisted'],
  values: [98, 76, 48, 26],
  colors: ['#10B981', '#2563EB', '#F59E0B', '#6D28D9']
};

const CONTRIBUTIONS = [
  { name: 'Rahul Sharma', amt: '₹50,000', date: '10 May 2025' },
  { name: 'Priya Patel',   amt: '₹25,000', date: '08 May 2025' },
  { name: 'Arjun Mehta',  amt: '₹15,000', date: '08 May 2025' },
  { name: 'Amit Verma',   amt: '₹10,000', date: '02 May 2025' },
  { name: 'Neha Singh',   amt: '₹7,500',  date: '01 May 2025' }
];

const IMPACTS = [
  { label: 'Students Mentored', value: '1,248', icon: '👨‍🎓' },
  { label: 'Jobs Referred',      value: '248',   icon: '💼' },
  { label: 'Hiring Partners',   value: '156',   icon: '🏢' },
  { label: 'Scholarships',      value: '₹12.8L', icon: '🎓' },
  { label: 'Events Conducted',   value: '48',    icon: '📅' },
  { label: 'Lives Impacted',    value: '8,462', icon: '❤️' }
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

/* ═══ ALUMNI GROWTH AREA CHART ════════════════════════════ */
function AlumniGrowthChart() {
  const ref = useRef(null); const inst = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type: 'line',
      data: {
        labels: MONTHS,
        datasets: [{ label: 'Total Alumni', data: GROWTH_DATA, borderColor: '#6D28D9', backgroundColor: 'rgba(109,40,217,.08)', fill: true, tension: .4, borderWidth: 2, pointRadius: 3 }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { y: { grid: { color: '#f1f5f9' }, max: 5000 }, x: { grid: { display: false } } }
      }
    });
    return () => inst.current?.destroy();
  }, []);
  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '.85rem' }}>
        <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>Alumni Growth</h3>
        <select style={{ padding: '.28rem .6rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '.73rem', background: '#fff' }}>
          <option>This Year</option>
        </select>
      </div>
      <div style={{ height: 200 }}><canvas ref={ref} /></div>
    </div>
  );
}

/* ═══ ALUMNI BY BATCH DOUGHNUT CHART ══════════════════════ */
function AlumniBatchChart() {
  const ref = useRef(null); const inst = useRef(null);
  const total = BATCH_DATA.values.reduce((a, b) => a + b, 0);
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type: 'doughnut',
      data: { labels: BATCH_DATA.labels, datasets: [{ data: BATCH_DATA.values, backgroundColor: BATCH_DATA.colors, borderWidth: 2, borderColor: '#fff' }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, cutout: '65%' }
    });
    return () => inst.current?.destroy();
  }, []);
  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)', height: '100%' }}>
      <h3 style={{ fontSize: '.95rem', fontWeight: 700, marginBottom: '1rem' }}>Alumni by Batch</h3>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <div style={{ width: 130, height: 130, position: 'relative', flexShrink: 0 }}>
          <canvas ref={ref} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
            <strong style={{ fontSize: '1.4rem' }}>{total.toLocaleString()}</strong>
            <span style={{ fontSize: '.6rem', color: 'var(--text-muted)' }}>Total</span>
          </div>
        </div>
        <div style={{ flex: 1, fontSize: '.73rem', display: 'flex', flexDirection: 'column', gap: '.38rem' }}>
          {BATCH_DATA.labels.map((l, i) => (
            <div key={l} style={{ display: 'flex', alignItems: 'center', gap: '.4rem' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: BATCH_DATA.colors[i], flexShrink: 0 }} />
              <span style={{ flex: 1, color: 'var(--text-muted)' }}>{l}</span>
              <span style={{ fontWeight: 700 }}>{BATCH_DATA.values[i]} ({((BATCH_DATA.values[i]/total)*100).toFixed(1)}%)</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══ RECENT ALUMNI TABLE ═════════════════════════════════ */
function RecentAlumniTable({ data }) {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const PER = 6;
  const filtered = data.filter(a => a.name.toLowerCase().includes(search.toLowerCase()) || a.comp.toLowerCase().includes(search.toLowerCase()));
  const paged = filtered.slice((page - 1) * PER, page * PER);

  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
      <div style={{ padding: '.9rem 1.25rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>Recent Alumni</h3>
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
        <table className="alumni-table">
          <thead><tr>
            <th>Name</th><th>Batch</th><th>Current Company</th><th>Designation</th><th>Location</th><th>Connect</th>
          </tr></thead>
          <tbody>
            {paged.map((a, i) => (
              <tr key={i}>
                <td style={{ fontWeight: 700 }}>{a.name}</td>
                <td>{a.batch}</td>
                <td>{a.comp}</td>
                <td style={{ color: 'var(--text-muted)' }}>{a.role}</td>
                <td style={{ color: 'var(--text-muted)' }}>{a.loc}</td>
                <td>
                  <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center' }}>
                    <a href="#" style={{ fontSize: '0.72rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View Profile</a>
                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }} onClick={() => alert(`Starting chat with ${a.name}...`)}><FiMessageSquare /></button>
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

/* ═══ TOP COMPANIES BAR CHART ═════════════════════════════ */
function TopCompaniesChart() {
  const ref = useRef(null); const inst = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type: 'bar',
      data: {
        labels: TOP_COMPANIES.labels,
        datasets: [{ data: TOP_COMPANIES.values, backgroundColor: '#2563EB', borderRadius: 4 }]
      },
      options: {
        indexAxis: 'y', responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { x: { grid: { color: '#f1f5f9' } }, y: { grid: { display: false } } }
      }
    });
    return () => inst.current?.destroy();
  }, []);
  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
        <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>Top Companies</h3>
        <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
      </div>
      <div style={{ height: 180 }}><canvas ref={ref} /></div>
    </div>
  );
}

/* ═══ REFERRALS DOUGHNUT CHART ════════════════════════════ */
function ReferralsChart() {
  const ref = useRef(null); const inst = useRef(null);
  const total = REFERRALS_DATA.values.reduce((a, b) => a + b, 0);
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type: 'doughnut',
      data: { labels: REFERRALS_DATA.labels, datasets: [{ data: REFERRALS_DATA.values, backgroundColor: REFERRALS_DATA.colors, borderWidth: 2, borderColor: '#fff' }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, cutout: '65%' }
    });
    return () => inst.current?.destroy();
  }, []);
  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)', height: '100%' }}>
      <h3 style={{ fontSize: '.95rem', fontWeight: 700, marginBottom: '0.85rem' }}>Job Referrals by Alumni</h3>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <div style={{ width: 110, height: 110, position: 'relative', flexShrink: 0 }}>
          <canvas ref={ref} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
            <strong style={{ fontSize: '1.25rem' }}>{total.toLocaleString()}</strong>
            <span style={{ fontSize: '.54rem', color: 'var(--text-muted)' }}>Total</span>
          </div>
        </div>
        <div style={{ flex: 1, fontSize: '.71rem', display: 'flex', flexDirection: 'column', gap: '.3rem' }}>
          {REFERRALS_DATA.labels.map((l, i) => (
            <div key={l} style={{ display: 'flex', alignItems: 'center', gap: '.35rem' }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: REFERRALS_DATA.colors[i], flexShrink: 0 }} />
              <span style={{ flex: 1, color: 'var(--text-muted)', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>{l}</span>
              <span style={{ fontWeight: 700 }}>{REFERRALS_DATA.values[i]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══ ADD ALUMNI MODAL ════════════════════════════════════ */
function AddAlumniModal({ isOpen, onClose, onAdd }) {
  const [name, setName] = useState('');
  const [batch, setBatch] = useState('2024');
  const [comp,  setComp]  = useState('Google');
  const [role,  setRole]  = useState('Software Engineer');
  const [loc,   setLoc]   = useState('Bangalore');

  const handleSubmit = e => {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd({ name, batch, comp, role, loc });
    setName('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000 }}>
      <div style={{ background: '#fff', borderRadius: 12, padding: '1.5rem', width: 340, boxShadow: 'var(--shadow-lg)' }}>
        <h3 style={{ margin: '0 0 1rem', fontSize: '1rem', fontWeight: 800 }}>Add New Alumnus</h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontSize: '0.74rem', fontWeight: 700 }}>Full Name</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Rahul Sharma"
              style={{ padding: '0.45rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '0.8rem', outline: 'none' }} />
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <label style={{ fontSize: '0.74rem', fontWeight: 700 }}>Batch</label>
              <input type="text" value={batch} onChange={e => setBatch(e.target.value)} placeholder="2024"
                style={{ padding: '0.45rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '0.8rem', outline: 'none' }} />
            </div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <label style={{ fontSize: '0.74rem', fontWeight: 700 }}>Location</label>
              <input type="text" value={loc} onChange={e => setLoc(e.target.value)} placeholder="Bangalore"
                style={{ padding: '0.45rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '0.8rem', outline: 'none' }} />
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontSize: '0.74rem', fontWeight: 700 }}>Company</label>
            <select value={comp} onChange={e => setComp(e.target.value)}
              style={{ padding: '0.45rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '0.8rem', outline: 'none' }}>
              <option>Google</option><option>Microsoft</option><option>Amazon</option><option>Adobe</option>
            </select>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontSize: '0.74rem', fontWeight: 700 }}>Designation</label>
            <input type="text" value={role} onChange={e => setRole(e.target.value)} placeholder="Software Engineer"
              style={{ padding: '0.45rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '0.8rem', outline: 'none' }} />
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
            <button type="submit" className="btn-add-alumni" style={{ flex: 1, justifyContent: 'center' }}>Save Alumnus</button>
            <button type="button" className="btn-export-report" style={{ flex: 1, justifyContent: 'center' }} onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ═══ NAVBAR ══════════════════════════════════════════════ */
function ALNavbar({ search, setSearch, theme, setTheme, onAddClick }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="top-navbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <button style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', color: 'var(--text-muted)' }}>☰</button>
        <div>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>Alumni Dashboard</h2>
          <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>Stay connected, give back and grow together.</span>
        </div>
      </div>
      <div className="top-navbar-search" style={{ maxWidth: 340 }}>
        <span className="search-icon"><FiSearch /></span>
        <input type="text" placeholder="Search alumni, companies, events..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <button className="btn-add-alumni" onClick={onAddClick}><FiPlus size={14}/> Add Alumni</button>
        <div style={{ display: 'flex', gap: '1rem', fontSize: '1.15rem', color: 'var(--text-muted)', cursor: 'pointer', alignItems: 'center' }}>
          <span style={{ position: 'relative' }}>
            <FiBell />
            <span style={{ position: 'absolute', top: -6, right: -6, width: 15, height: 15, background: '#EF4444', borderRadius: '50%', display: 'flex', alignItems: 'center', justify: 'center', color: '#fff', fontSize: '0.6rem', fontWeight: 700 }}>15</span>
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
export default function AlumniDashboard() {
  const [activeTab,    setActiveTab]    = useState('dashboard');
  const [theme,        setTheme]        = useState('light');
  const [search,       setSearch]       = useState('');
  const [alumniList,   setAlumniList]   = useState(INITIAL_ALUMNI);
  const [isModalOpen,  setIsModalOpen]  = useState(false);

  const totalAlumniCount = alumniList.length + 4376;

  const kpis = [
    { label: 'Total Alumni',     value: totalAlumniCount, sub: '12.6%', positive: true, icon: '🎓', iconBg: '#ede9fe' },
    { label: 'Active Alumni',    value: '1,248',          sub: '10.3%', positive: true, icon: '⚡', iconBg: '#dbeafe' },
    { label: 'Placed Alumni',    value: '3,856',          sub: '11.8%', positive: true, icon: '💼', iconBg: '#d1fae5' },
    { label: 'Alumni Mentors',   value: '286',            sub: '9.4%',  positive: true, icon: '👥', iconBg: '#fef3c7' },
    { label: 'Contributions',    value: '₹18.6L',         sub: '14.2%', positive: true, icon: '❤️', iconBg: '#fce7f3' },
    { label: 'Events This Year', value: '24',             sub: '20.0%', positive: true, icon: '📅', iconBg: '#cffafe' }
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f8fafc', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div style={{ flex: 1, marginLeft: '260px', display: 'flex', flexDirection: 'column' }}>
        <ALNavbar search={search} setSearch={setSearch} theme={theme} setTheme={setTheme} onAddClick={() => setIsModalOpen(true)} />

        <div style={{ padding: '2rem', marginTop: '70px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

          {/* ROW 1 — KPIs */}
          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: '1rem' }}>
            {kpis.map((k, i) => <KPICard key={i} {...k} />)}
          </section>

          {/* ROW 2 — Growth Area Chart | Batch Doughnut | Location Heatmap summary */}
          <section className="alumni-grid-three-col">
            <AlumniGrowthChart />
            <AlumniBatchChart />
            {/* Location metrics */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)', height: '100%' }}>
              <h3 style={{ fontSize: '.95rem', fontWeight: 700, marginBottom: '0.85rem' }}>Alumni by Location</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.42rem' }}>
                {LOCATIONS.map(l => (
                  <div key={l.name} style={{ display: 'flex', alignItems: 'center', justify: 'space-between', fontSize: '0.74rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                      <span style={{ width: 7, height: 7, borderRadius: '50%', background: l.color }} />
                      <strong style={{ color: 'var(--text-main)' }}>{l.name}</strong>
                    </div>
                    <span style={{ color: 'var(--text-muted)' }}>{l.count.toLocaleString()} ({l.pct})</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ROW 3 — Recent Alumni Table | Top Companies horizontal bars | Upcoming events */}
          <section className="alumni-grid-three-col">
            <RecentAlumniTable data={alumniList} />
            <TopCompaniesChart />
            {/* Upcoming events list */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.85rem', alignItems: 'center' }}>
                <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>Upcoming Events</h3>
                <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
              </div>
              {UPCOMING_EVENTS.map((e, i) => (
                <div className="bm-item-row" key={i}>
                  <div className="bm-logo-box" style={{ background: '#ede9fe' }}>📅</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <strong style={{ fontSize: '0.78rem', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{e.name}</strong>
                    <span style={{ fontSize: '0.67rem', color: 'var(--text-muted)' }}>{e.date} • {e.time}</span>
                  </div>
                  <button className="btn-add-alumni" style={{ padding: '0.2rem 0.55rem', fontSize: '0.68rem', borderRadius: 4 }} onClick={() => alert(`Registered for ${e.name}!`)}>Join</button>
                </div>
              ))}
            </div>
          </section>

          {/* ROW 4 — Mentorship Cards | Referrals Doughnut | Recent Contributions */}
          <section className="alumni-grid-three-col">
            {/* Mentorship cards */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>Alumni Mentorship</h3>
                <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
              </div>
              {MENTORS.map((m, i) => (
                <div className="bm-item-row" key={i} style={{ padding: '0.45rem 0' }}>
                  <div className="bm-logo-box" style={{ background: '#eff6ff' }}>👥</div>
                  <div style={{ flex: 1 }}>
                    <strong style={{ fontSize: '0.78rem', display: 'block' }}>{m.name}</strong>
                    <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>{m.comp} • Mentor</span>
                  </div>
                  <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginRight: '0.5rem' }}>{m.mentees} Mentees</span>
                  <button className="btn-add-alumni" style={{ padding: '0.2rem 0.55rem', fontSize: '0.68rem', borderRadius: 4 }} onClick={() => alert(`Connecting with Mentor ${m.name}...`)}>Connect</button>
                </div>
              ))}
            </div>

            <ReferralsChart />

            {/* Recent Contributions */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.85rem', alignItems: 'center' }}>
                <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>Recent Contributions</h3>
                <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
              </div>
              {CONTRIBUTIONS.map((c, i) => (
                <div className="contrib-row" key={i}>
                  <div className="bm-logo-box" style={{ background: '#faf5ff' }}>❤️</div>
                  <div style={{ flex: 1 }}>
                    <strong style={{ fontSize: '0.77rem', display: 'block' }}>{c.name}</strong>
                    <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>Donated on {c.date}</span>
                  </div>
                  <strong style={{ fontSize: '0.82rem', color: '#10B981' }}>{c.amt}</strong>
                </div>
              ))}
            </div>
          </section>

          {/* BOTTOM SECTION — Alumni Impact Strip */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <h3 style={{ fontSize: '.95rem', fontWeight: 700, margin: '0 0 0.15rem' }}>Alumni Impact</h3>
            <div className="alumni-impact-strip">
              {IMPACTS.map((im, i) => (
                <div className="alumni-impact-item" key={i}>
                  <span style={{ fontSize: '1.35rem' }}>{im.icon}</span>
                  <div>
                    <div style={{ fontSize: '0.66rem', color: 'var(--text-muted)' }}>{im.label}</div>
                    <strong style={{ fontSize: '0.98rem', color: 'var(--text-main)' }}>{im.value}</strong>
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>
      </div>

      <AddAlumniModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onAdd={a => setAlumniList([a, ...alumniList])} />
    </div>
  );
}
