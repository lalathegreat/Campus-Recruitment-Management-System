import React, { useState, useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';
import {
  FiSearch, FiPlus, FiBell, FiMessageSquare, FiMoon, FiSun, FiChevronDown,
  FiMoreVertical, FiBookmark, FiTrendingUp, FiUsers, FiBriefcase, FiAward,
  FiDollarSign, FiGrid, FiCalendar, FiRefreshCw, FiDownload, FiFilter, FiChevronUp
} from 'react-icons/fi';
import Sidebar from '../components/Sidebar';
import '../components/Dashboard.css';
import '../components/Companies.css';

/* ── DATA ─────────────────────────────────────────────────── */
const tableData = [
  { logo: '🌐', name: 'Google', industry: 'Product Based', jobs: 28, hired: 48, pkg: '₹18.25 LPA', rating: 4.8 },
  { logo: '❖', name: 'Microsoft', industry: 'Product Based', jobs: 24, hired: 36, pkg: '₹16.00 LPA', rating: 4.7 },
  { logo: '▲', name: 'Amazon', industry: 'E-Commerce', jobs: 31, hired: 52, pkg: '₹14.50 LPA', rating: 4.6 },
  { logo: 'If', name: 'Infosys', industry: 'IT Services', jobs: 22, hired: 120, pkg: '₹6.20 LPA', rating: 4.2 },
  { logo: 'TCS', name: 'TCS', industry: 'IT Services', jobs: 18, hired: 98, pkg: '₹5.80 LPA', rating: 4.1 },
  { logo: 'Ac', name: 'Accenture', industry: 'IT Services', jobs: 16, hired: 76, pkg: '₹6.30 LPA', rating: 4.0 },
  { logo: 'D', name: 'Deloitte', industry: 'Consulting', jobs: 14, hired: 32, pkg: '₹10.30 LPA', rating: 4.3 },
  { logo: 'Or', name: 'Oracle', industry: 'Product Based', jobs: 12, hired: 28, pkg: '₹13.00 LPA', rating: 4.4 },
];

const recentCompanies = [
  { logo: '🟢', name: 'NVIDIA', industry: 'Product Based', category: 'AI & ML', added: '2 days ago' },
  { logo: '☁', name: 'Salesforce', industry: 'Product Based', category: 'CRM', added: '5 days ago' },
  { logo: '🅿', name: 'PayPal', industry: 'FinTech', category: 'Payments', added: '1 week ago' },
  { logo: '🔵', name: 'Blue Yonder', industry: 'Product Based', category: 'Supply Chain', added: '1 week ago' },
];

const upcomingVisits = [
  { day: '24', month: 'May', logo: '❖', company: 'Microsoft', role: 'Software Engineer', time: '10:00 AM - 01:00 PM', venue: 'Seminar Hall, Block A', status: 'Confirmed' },
  { day: '28', month: 'May', logo: '▲', company: 'Amazon', role: 'SDE Intern', time: '11:00 AM - 02:00 PM', venue: 'Auditorium', status: 'Confirmed' },
  { day: '02', month: 'Jun', logo: '🌐', company: 'Google', role: 'STEP Intern', time: '09:30 AM - 12:30 PM', venue: 'Seminar Hall, Block B', status: 'Confirmed' },
  { day: '06', month: 'Jun', logo: 'D', company: 'Deloitte', role: 'Analyst', time: '10:00 AM - 01:00 PM', venue: 'Auditorium', status: 'Confirmed' },
];

const aiInsights = [
  { icon: '📈', bg: '#eff6ff', text: 'Product based companies are hiring 35% more this month.', highlight: '35%' },
  { icon: '💡', bg: '#fef3c7', text: 'Highest demand for skills: React, Python, Java, AWS.', highlight: null },
  { icon: '💰', bg: '#d1fae5', text: 'Average package offered by product based companies increased by 12%.', highlight: '12%' },
  { icon: '🎯', bg: '#ede9fe', text: 'Students with DSA skills have 2× more chances of selection.', highlight: '2×' },
];

const hiresBars = [
  { label: 'Infosys', value: 120, max: 120, color: '#2563EB' },
  { label: 'TCS', value: 98, max: 120, color: '#6D28D9' },
  { label: 'Wipro', value: 84, max: 120, color: '#10B981' },
  { label: 'Accenture', value: 76, max: 120, color: '#F59E0B' },
  { label: 'Capgemini', value: 62, max: 120, color: '#EF4444' },
];

const pkgBars = [
  { label: 'Product Based', value: 14.85, max: 16, color: '#2563EB' },
  { label: 'Consulting', value: 11.20, max: 16, color: '#6D28D9' },
  { label: 'IT Services', value: 6.35, max: 16, color: '#10B981' },
  { label: 'E-Commerce', value: 7.80, max: 16, color: '#F59E0B' },
  { label: 'BFSI', value: 6.90, max: 16, color: '#EF4444' },
];

const ratingDist = [
  { label: '5 Star', pct: 60 },
  { label: '4 Star', pct: 25 },
  { label: '3 Star', pct: 10 },
  { label: '2 Star', pct: 3 },
  { label: '1 Star', pct: 2 },
];

/* ── STAR COMPONENT ─────────────────────────────────────────── */
function Stars({ rating }) {
  return (
    <span className="star-rating">
      {[1,2,3,4,5].map(i => (
        <span key={i} style={{ color: i <= Math.round(rating) ? '#F59E0B' : '#e2e8f0', fontSize: '0.85rem' }}>★</span>
      ))}
      <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginLeft: '2px' }}>{rating}</span>
    </span>
  );
}

/* ── KPI CARD ────────────────────────────────────────────────── */
function KPICard({ label, value, change, icon, iconBg }) {
  const [count, setCount] = useState('0');
  useEffect(() => {
    const raw = value.toString().replace(/[₹,\s]/g, '');
    const num = parseFloat(raw);
    if (isNaN(num)) { setCount(value); return; }
    let cur = 0;
    const steps = 30;
    const inc = num / steps;
    const timer = setInterval(() => {
      cur += inc;
      if (cur >= num) { clearInterval(timer); setCount(value); }
      else {
        if (value.includes('LPA')) setCount(`₹${cur.toFixed(2)} LPA`);
        else setCount(Math.floor(cur).toLocaleString());
      }
    }, 600 / steps);
    return () => clearInterval(timer);
  }, [value]);

  return (
    <div className="kpi-card-premium">
      <div className="kpi-card-header">
        <span className="kpi-title">{label}</span>
        <div style={{ width: 36, height: 36, borderRadius: 8, background: iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.15rem' }}>
          {icon}
        </div>
      </div>
      <div className="kpi-value-premium">{count}</div>
      <div style={{ fontSize: '0.75rem', color: '#10B981', fontWeight: 600, marginTop: '0.25rem' }}>
        ↑ {change} vs last month
      </div>
    </div>
  );
}

/* ── COMPANIES TABLE ─────────────────────────────────────────── */
function CompanyTable({ data }) {
  const [rows, setRows] = useState(data);
  const [sortCol, setSortCol] = useState('');
  const [sortAsc, setSortAsc] = useState(true);

  const sort = (col) => {
    const asc = sortCol === col ? !sortAsc : true;
    setSortCol(col); setSortAsc(asc);
    setRows([...rows].sort((a, b) => {
      let A = a[col], B = b[col];
      if (col === 'pkg') { A = parseFloat(A.replace(/[₹\sLPA,]/g,'')); B = parseFloat(B.replace(/[₹\sLPA,]/g,'')); }
      return asc ? (A > B ? 1 : -1) : (A < B ? 1 : -1);
    }));
  };

  const Th = ({ col, children }) => (
    <th onClick={() => sort(col)}>
      {children} {sortCol === col ? (sortAsc ? '▲' : '▼') : ''}
    </th>
  );

  return (
    <div style={{ overflowX: 'auto', maxHeight: '360px', overflowY: 'auto' }}>
      <table className="companies-table">
        <thead>
          <tr>
            <Th col="name">Company</Th>
            <Th col="industry">Industry</Th>
            <Th col="jobs">Jobs Posted</Th>
            <Th col="hired">Students Hired</Th>
            <Th col="pkg">Avg Package</Th>
            <Th col="rating">Rating</Th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <div className="company-logo-badge">{r.logo}</div>
                  <strong>{r.name}</strong>
                </div>
              </td>
              <td style={{ color: 'var(--text-muted)' }}>{r.industry}</td>
              <td>{r.jobs}</td>
              <td><strong>{r.hired}</strong></td>
              <td style={{ color: '#2563EB', fontWeight: 700 }}>{r.pkg}</td>
              <td><Stars rating={r.rating} /></td>
              <td>
                <button className="action-menu-btn"><FiMoreVertical /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ── DOUGHNUT CHART (industry) ───────────────────────────────── */
function IndustryDoughnut() {
  const ref = useRef(null);
  const inst = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    const ctx = ref.current.getContext('2d');
    inst.current = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['IT Services', 'Product Based', 'Consulting', 'E-Commerce', 'BFSI', 'Others'],
        datasets: [{ data: [42, 38, 18, 16, 14, 28], backgroundColor: ['#2563EB','#6D28D9','#10B981','#F59E0B','#EF4444','#8B5CF6'], borderWidth: 2, borderColor: '#fff' }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, cutout: '65%' }
    });
    return () => inst.current?.destroy();
  }, []);

  const segments = [
    { label: 'IT Services', val: '42 (26.9%)', color: '#2563EB' },
    { label: 'Product Based', val: '38 (24.4%)', color: '#6D28D9' },
    { label: 'Consulting', val: '18 (11.5%)', color: '#10B981' },
    { label: 'E-Commerce', val: '16 (10.3%)', color: '#F59E0B' },
    { label: 'BFSI', val: '14 (9.0%)', color: '#EF4444' },
    { label: 'Others', val: '28 (17.9%)', color: '#8B5CF6' },
  ];

  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.5rem', boxShadow: 'var(--shadow-sm)', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Companies by Industry</h3>
        <a href="#" style={{ fontSize: '0.75rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
      </div>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <div style={{ width: 140, height: 140, position: 'relative', flexShrink: 0 }}>
          <canvas ref={ref} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
            <strong style={{ fontSize: '1.4rem' }}>156</strong>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Total</span>
          </div>
        </div>
        <div style={{ flex: 1, fontSize: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          {segments.map((s) => (
            <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: s.color, flexShrink: 0 }} />
              <span style={{ color: 'var(--text-muted)' }}>{s.label}</span>
              <span style={{ marginLeft: 'auto', fontWeight: 600 }}>{s.val}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── LINE CHART (growth trend) ───────────────────────────────── */
function GrowthLineChart() {
  const ref = useRef(null);
  const inst = useRef(null);
  const [range, setRange] = useState('This Year');

  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    const ctx = ref.current.getContext('2d');
    inst.current = new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Jan','Feb','Mar','Apr','May','Jun'],
        datasets: [{
          label: 'Companies',
          data: [60, 80, 95, 115, 135, 156],
          borderColor: '#8B5CF6',
          backgroundColor: 'rgba(139,92,246,0.1)',
          fill: true, tension: 0.4, borderWidth: 2.5,
          pointBackgroundColor: '#8B5CF6'
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: { grid: { color: '#f1f5f9' }, ticks: { stepSize: 50 } },
          x: { grid: { display: false } }
        }
      }
    });
    return () => inst.current?.destroy();
  }, [range]);

  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.5rem', boxShadow: 'var(--shadow-sm)', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Company Growth Trend</h3>
        <select value={range} onChange={e => setRange(e.target.value)}
          style={{ padding: '0.3rem 0.6rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '0.75rem', fontWeight: 600, background: '#fff' }}>
          <option>This Year</option>
          <option>Last Year</option>
        </select>
      </div>
      <div style={{ height: 200, position: 'relative' }}>
        <canvas ref={ref} />
        <div style={{ position: 'absolute', top: 8, right: 8, background: '#8B5CF6', color: '#fff', fontSize: '0.65rem', fontWeight: 'bold', padding: '0.15rem 0.4rem', borderRadius: 4 }}>156</div>
      </div>
    </div>
  );
}

/* ── HORIZONTAL BAR SECTION ──────────────────────────────────── */
function HBarSection({ title, bars, viewLink }) {
  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.5rem', boxShadow: 'var(--shadow-sm)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>{title}</h3>
        <a href="#" style={{ fontSize: '0.75rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
      </div>
      {bars.map((b, i) => (
        <div className="hbar-item" key={i}>
          <span className="hbar-label">{b.label}</span>
          <div className="hbar-track">
            <div className="hbar-fill" style={{ width: `${(b.value / b.max) * 100}%`, background: b.color }} />
          </div>
          <span className="hbar-value">{typeof b.value === 'number' && b.value < 20 ? `₹${b.value} LPA` : b.value}</span>
        </div>
      ))}
    </div>
  );
}

/* ── RATING CARD ─────────────────────────────────────────────── */
function RatingCard() {
  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.5rem', boxShadow: 'var(--shadow-sm)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Company Ratings</h3>
        <a href="#" style={{ fontSize: '0.75rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
        <span style={{ fontSize: '2rem', fontWeight: 800 }}>4.3</span>
        <div>
          <div style={{ color: '#F59E0B', fontSize: '1.1rem' }}>★★★★★</div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Avg Rating</div>
        </div>
      </div>
      {ratingDist.map((r) => (
        <div className="rating-bar-row" key={r.label}>
          <span className="rating-bar-label">{r.label}</span>
          <div className="rating-bar-track">
            <div className="rating-bar-fill" style={{ width: `${r.pct}%` }} />
          </div>
          <span className="rating-bar-pct">{r.pct}%</span>
        </div>
      ))}
    </div>
  );
}

/* ── RECENTLY ADDED ──────────────────────────────────────────── */
function RecentlyAdded() {
  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.5rem', boxShadow: 'var(--shadow-sm)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Recently Added Companies</h3>
        <a href="#" style={{ fontSize: '0.75rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
      </div>
      {recentCompanies.map((c, i) => (
        <div className="recent-company-row" key={i}>
          <span style={{ fontSize: '1.4rem' }}>{c.logo}</span>
          <div style={{ flex: 1 }}>
            <strong style={{ fontSize: '0.85rem', display: 'block' }}>{c.name}</strong>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{c.industry} &bull; {c.category}</span>
          </div>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{c.added}</span>
          <FiBookmark style={{ cursor: 'pointer', color: 'var(--text-muted)', fontSize: '0.9rem' }} />
        </div>
      ))}
    </div>
  );
}

/* ── UPCOMING VISITS ─────────────────────────────────────────── */
function UpcomingVisits() {
  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.5rem', boxShadow: 'var(--shadow-sm)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Upcoming Company Visits</h3>
        <a href="#" style={{ fontSize: '0.75rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {upcomingVisits.map((v, i) => (
          <div className="visit-timeline-item" key={i}>
            <div className="visit-date-badge">
              <span className="visit-date-day">{v.day}</span>
              <span className="visit-date-month">{v.month}</span>
            </div>
            <span style={{ fontSize: '1.3rem' }}>{v.logo}</span>
            <div style={{ flex: 1 }}>
              <strong style={{ fontSize: '0.82rem', display: 'block' }}>{v.company}</strong>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block' }}>{v.role}</span>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>📍 {v.venue}</span>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block' }}>{v.time}</span>
              <span style={{ background: '#d1fae5', color: '#065f46', fontSize: '0.68rem', fontWeight: 700, padding: '0.15rem 0.5rem', borderRadius: '10px' }}>
                {v.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── AI INSIGHTS CARD ────────────────────────────────────────── */
function AIInsightsCard() {
  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.5rem', boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column' }}>
      <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
        🤖 AI Insights
      </h3>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {aiInsights.map((item, i) => (
          <div className="ai-insight-item" key={i}>
            <div className="ai-insight-icon" style={{ background: item.bg }}>{item.icon}</div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-main)', lineHeight: 1.4, margin: 0 }}>
              {item.text}
            </p>
          </div>
        ))}
      </div>
      <button
        style={{ marginTop: '1.25rem', background: '#2563EB', color: '#fff', border: 'none', borderRadius: 8, padding: '0.6rem 1rem', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer', transition: '0.2s', width: '100%' }}
        onMouseEnter={e => e.currentTarget.style.background = '#1d4ed8'}
        onMouseLeave={e => e.currentTarget.style.background = '#2563EB'}
        onClick={() => alert('Loading detailed AI insights...')}
      >
        View Detailed Insights
      </button>
    </div>
  );
}

/* ── COMPANIES NAVBAR ────────────────────────────────────────── */
function CompaniesNavbar({ globalSearch, setGlobalSearch, themeMode, setThemeMode }) {
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header className="top-navbar" style={{ left: '260px' }}>
      {/* Left */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <button style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', color: 'var(--text-muted)' }}>☰</button>
        <div>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-main)' }}>Companies Dashboard</h2>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Manage and track all recruiting companies</span>
        </div>
      </div>

      {/* Center search */}
      <div className="top-navbar-search" style={{ maxWidth: 420 }}>
        <span className="search-icon"><FiSearch /></span>
        <input
          type="text"
          placeholder="Search companies by name, industry, recruiter..."
          value={globalSearch}
          onChange={e => setGlobalSearch(e.target.value)}
        />
        <span style={{ position: 'absolute', right: '0.85rem', fontSize: '0.7rem', fontWeight: 700, background: '#f8fafc', padding: '0.15rem 0.35rem', borderRadius: 4, border: '1px solid #e2e8f0', color: '#94a3b8' }}>⌘K</span>
      </div>

      {/* Right */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button className="btn-add-company" onClick={() => alert('Add New Company flow...')}>
          <FiPlus /> Add New Company
        </button>

        <div style={{ display: 'flex', gap: '1rem', fontSize: '1.15rem', color: 'var(--text-muted)', cursor: 'pointer', alignItems: 'center' }}>
          <span style={{ position: 'relative' }} onClick={() => alert('Notifications')}>
            <FiBell />
            <span style={{ position: 'absolute', top: -6, right: -6, width: 15, height: 15, background: '#EF4444', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '0.6rem', fontWeight: 700 }}>7</span>
          </span>
          <span style={{ position: 'relative' }} onClick={() => alert('Messages')}>
            <FiMessageSquare />
            <span style={{ position: 'absolute', top: -6, right: -6, width: 15, height: 15, background: '#EF4444', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '0.6rem', fontWeight: 700 }}>3</span>
          </span>
          <span onClick={() => setThemeMode(themeMode === 'light' ? 'dark' : 'light')}>
            {themeMode === 'light' ? <FiMoon /> : <FiSun />}
          </span>
        </div>

        {/* Avatar */}
        <div style={{ position: 'relative' }}>
          <div onClick={() => setProfileOpen(!profileOpen)} style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', cursor: 'pointer' }}>
            <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#2563EB', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.8rem' }}>AV</div>
            <FiChevronDown style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }} />
          </div>
          {profileOpen && (
            <div style={{ position: 'absolute', right: 0, top: '110%', width: 150, background: '#fff', border: '1px solid var(--border)', borderRadius: 6, boxShadow: 'var(--shadow-md)', zIndex: 1000, overflow: 'hidden' }}>
              <a href="#" style={{ display: 'block', padding: '0.5rem 1rem', fontSize: '0.8rem', color: 'var(--text-main)', textDecoration: 'none' }} onClick={() => setProfileOpen(false)}>My Profile</a>
              <a href="#" style={{ display: 'block', padding: '0.5rem 1rem', fontSize: '0.8rem', color: 'var(--text-main)', textDecoration: 'none' }} onClick={() => setProfileOpen(false)}>Settings</a>
              <a href="/login" style={{ display: 'block', padding: '0.5rem 1rem', fontSize: '0.8rem', color: '#EF4444', textDecoration: 'none', borderTop: '1px solid var(--border)' }}>Log Out</a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

/* ── MAIN PAGE ───────────────────────────────────────────────── */
export default function CompaniesDashboard() {
  const [activeTab, setActiveTab] = useState('companies');
  const [themeMode, setThemeMode] = useState('light');
  const [globalSearch, setGlobalSearch] = useState('');

  const kpis = [
    { label: 'Total Companies', value: '156', change: '12.4%', icon: '🏢', iconBg: '#ede9fe' },
    { label: 'Active Companies', value: '98', change: '8.6%', icon: '✅', iconBg: '#d1fae5' },
    { label: 'New Companies', value: '18', change: '20%', icon: '🆕', iconBg: '#dbeafe' },
    { label: 'Companies Visited', value: '42', change: '10%', icon: '📍', iconBg: '#fef3c7' },
    { label: 'Total Offers', value: '1,248', change: '15.3%', icon: '🎁', iconBg: '#cffafe' },
    { label: 'Average Package', value: '₹8.75 LPA', change: '9.2%', icon: '💰', iconBg: '#fce7f3' },
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f8fafc', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      {/* Shared Sidebar — Companies tab active */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div style={{ flex: 1, marginLeft: '260px', display: 'flex', flexDirection: 'column' }}>
        <CompaniesNavbar
          globalSearch={globalSearch}
          setGlobalSearch={setGlobalSearch}
          themeMode={themeMode}
          setThemeMode={setThemeMode}
        />

        {/* Page Body */}
        <div style={{ padding: '2rem', marginTop: '70px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

          {/* ROW 1 — KPI Cards */}
          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: '1rem' }}>
            {kpis.map((k, i) => <KPICard key={i} {...k} />)}
          </section>

          {/* ROW 2 — Table | Doughnut | Line Chart */}
          <section style={{ display: 'grid', gridTemplateColumns: '4.8fr 2.6fr 3fr', gap: '1.5rem' }}>
            {/* Table card */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border)' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Top Recruiting Companies</h3>
                <a href="#" style={{ fontSize: '0.75rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
              </div>
              <CompanyTable data={tableData} />
            </div>

            <IndustryDoughnut />
            <GrowthLineChart />
          </section>

          {/* ROW 3 — Hires Bar | Pkg Bar | Ratings */}
          <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem' }}>
            <HBarSection title="Top Companies by Hires" bars={hiresBars} />
            <HBarSection title="Average Package by Industry" bars={pkgBars} />
            <RatingCard />
          </section>

          {/* ROW 4 — Recently Added | Upcoming Visits | AI Insights */}
          <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem' }}>
            <RecentlyAdded />
            <UpcomingVisits />
            <AIInsightsCard />
          </section>

        </div>
      </div>
    </div>
  );
}
